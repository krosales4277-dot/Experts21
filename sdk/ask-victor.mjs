#!/usr/bin/env node
// Ask the bakery-operations-manager expert ("Victor") a question with the Claude Agent SDK.
//
// What it does:
//   1. Loads the agent definition from ../.claude/agents/<agent>.md (YAML frontmatter + system prompt).
//   2. Loads the agent's knowledge folder (../knowledge/<agent>/) and ../knowledge/shared/,
//      and appends their text to the agent's prompt. PDFs are converted with `pdftotext` when it is installed.
//   3. Registers the agent programmatically via the SDK `agents` option, asks the main thread to
//      delegate the question to it explicitly, and prints the agent's answer.
//
// Usage:  node ask-victor.mjs [--dry-run] [--agent NAME] [--main-model MODEL] "your question"

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");
const MAX_FILE_CHARS = 80_000;            // cap per knowledge file (about 20k tokens)
const TEXT_EXT = new Set([".md", ".txt", ".csv", ".json", ".tsv"]);

// ---------- command line ----------
function parseArgs(argv) {
  const opts = { dryRun: false, agent: "bakery-operations-manager", mainModel: "sonnet", question: "" };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--agent") opts.agent = argv[++i];
    else if (a === "--main-model") opts.mainModel = argv[++i];
    else if (a === "-h" || a === "--help") opts.help = true;
    else rest.push(a);
  }
  opts.question = rest.join(" ").trim();
  return opts;
}

// ---------- agent loading ----------
export function loadAgent(name) {
  const file = path.join(REPO, ".claude", "agents", `${name}.md`);
  if (!existsSync(file)) throw new Error(`Agent file not found: ${path.relative(REPO, file)}`);
  const text = readFileSync(file, "utf8");
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: frontmatter must start on line 1 and be closed with ---`);
  const fm = parseYaml(m[1]) ?? {};
  if (!fm.name || !fm.description) throw new Error(`${file}: frontmatter needs name and description`);
  const toList = (v) => (Array.isArray(v) ? v : String(v ?? "").split(",")).map((s) => s.trim()).filter(Boolean);
  const persona = (m[2].match(/Your name is \*\*([^*]+)\*\*/) || [])[1] ?? fm.name;
  const skills = toList(fm.skills);
  const missingSkills = skills.filter((s) => !existsSync(path.join(REPO, ".claude", "skills", s, "SKILL.md")));
  return {
    file, persona, missingSkills,
    name: fm.name,
    definition: {
      description: fm.description,
      prompt: m[2].trim(),
      tools: fm.tools ? toList(fm.tools) : undefined,
      model: fm.model,
      skills,
    },
  };
}

// ---------- knowledge loading ----------
function hasPdftotext() {
  try { execFileSync("pdftotext", ["-v"], { stdio: "ignore" }); return true; } catch { return false; }
}

export function loadKnowledge(name) {
  const dirs = [path.join(REPO, "knowledge", name), path.join(REPO, "knowledge", "shared")];
  const canPdf = hasPdftotext();
  const files = [];
  for (const dir of dirs) {
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).sort()) {
      const full = path.join(dir, f);
      if (!statSync(full).isFile()) continue;
      const rel = path.relative(REPO, full);
      const ext = path.extname(f).toLowerCase();
      let text = null, mode;
      if (TEXT_EXT.has(ext)) { text = readFileSync(full, "utf8"); mode = "text"; }
      else if (ext === ".pdf" && canPdf) {
        try { text = execFileSync("pdftotext", ["-layout", full, "-"], { maxBuffer: 64 * 1024 * 1024 }).toString("utf8"); mode = "pdf→text"; }
        catch { mode = "pdf (unreadable: agent must open it itself)"; }
      } else mode = ext === ".pdf" ? "pdf (pdftotext not installed: agent reads it with Read)" : "binary (listed only)";
      let truncated = false;
      if (text && text.length > MAX_FILE_CHARS) { text = text.slice(0, MAX_FILE_CHARS); truncated = true; }
      files.push({ rel, mode, chars: text ? text.length : 0, truncated, text });
    }
  }
  return files;
}

function knowledgeSection(files) {
  if (!files.length) return "\n\n## Knowledge folder contents\nNo knowledge files found.\n";
  const parts = files.map((f) => f.text
    ? `### ${f.rel} (${f.mode}${f.truncated ? `, truncated to ${MAX_FILE_CHARS} chars` : ""})\n\`\`\`\n${f.text}\n\`\`\``
    : `### ${f.rel}\n(${f.mode})`);
  return "\n\n## Knowledge folder contents (pre-loaded by sdk/ask-victor.mjs)\n" +
    "These files from your knowledge folders are already loaded below, so you don't need to re-read them. " +
    "Treat them as the consultant's own documents and tag figures from them [Internal], citing the file path.\n\n" +
    parts.join("\n\n") + "\n";
}

// ---------- main ----------
async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || (!opts.question && !opts.dryRun)) {
    console.log('Usage: node ask-victor.mjs [--dry-run] [--agent NAME] [--main-model MODEL] "your question"');
    process.exit(opts.help ? 0 : 1);
  }

  const agent = loadAgent(opts.agent);
  const knowledge = loadKnowledge(opts.agent);
  const definition = { ...agent.definition, prompt: agent.definition.prompt + knowledgeSection(knowledge) };

  const options = {
    cwd: REPO,                                   // so docs/, knowledge/ and work/ paths resolve
    settingSources: ["project"],                 // loads CLAUDE.md and .claude/skills (needed for skill preloading)
    agents: { [agent.name]: definition },        // programmatic definition overrides the file-based one of the same name
    model: opts.mainModel,                       // main thread only relays; the agent uses its own `model`
    systemPrompt:
      `You are a relay for one expert agent. For every request, call the Agent tool with subagent_type "${agent.name}", ` +
      `pass the user's question unchanged, and wait for the agent to finish. Then output the agent's final report verbatim, ` +
      `with no preamble, summary or commentary. Never answer the question yourself and never use any other agent.`,
    allowedTools: ["Agent", "Read", "Grep", "Glob", "Skill", "WebSearch", "WebFetch", "Bash(pdftotext *)"],
    disallowedTools: ["Agent(fork)"],
    permissionMode: "dontAsk",                   // anything not pre-approved above (e.g. Write, Edit) is denied
    maxTurns: 40,
  };

  if (opts.dryRun) {
    console.log(`Agent file:   ${path.relative(REPO, agent.file)}`);
    console.log(`Agent name:   ${agent.name}   Persona: ${agent.persona}   Model: ${definition.model ?? "(inherit)"}`);
    console.log(`Description:  ${definition.description}`);
    console.log(`Tools:        ${definition.tools?.join(", ") ?? "(all)"}`);
    console.log(`Skills (${definition.skills.length}):  ${definition.skills.join(", ")}`);
    if (agent.missingSkills.length) console.log(`  MISSING skill folders: ${agent.missingSkills.join(", ")}`);
    console.log(`Knowledge files:`);
    for (const f of knowledge) console.log(`  - ${f.rel}  [${f.mode}]  ${f.chars} chars${f.truncated ? " (truncated)" : ""}`);
    console.log(`System prompt: ${agent.definition.prompt.length} chars + knowledge ${definition.prompt.length - agent.definition.prompt.length} chars = ${definition.prompt.length} chars`);
    const sdk = await import("@anthropic-ai/claude-agent-sdk");
    console.log(`SDK loaded:   query() ${typeof sdk.query === "function" ? "available" : "MISSING"}`);
    // Start a real SDK session but never send a prompt: Claude Code initializes, registers the agents,
    // and we ask it which agents it knows about. No model request is made.
    let release;
    const idle = (async function* () { await new Promise((r) => (release = r)); })();
    const q = sdk.query({ prompt: idle, options });
    let registered = null;
    try {
      const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error("timed out after 60s")), 60_000));
      const agents = await Promise.race([q.supportedAgents(), timeout]);
      registered = agents.find((a) => a.name === agent.name) ?? null;
      console.log(`SDK session:  ${agents.length} agents registered; ${agent.name} ${registered ? `present (model: ${registered.model ?? "inherit"})` : "NOT FOUND"}`);
    } catch (e) {
      console.log(`SDK session:  could not start (${e.message})`);
    } finally {
      release?.(); q.close();
    }
    console.log(`Question:     ${opts.question || "(none)"}`);
    console.log("Dry run only: no question was sent to the model.");
    process.exit(agent.missingSkills.length || !registered ? 1 : 0);
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("ANTHROPIC_API_KEY is not set. Export it first (see sdk/README.md), or use --dry-run to test loading.");
    process.exit(1);
  }

  const { query } = await import("@anthropic-ai/claude-agent-sdk");
  console.error(`Asking ${agent.persona} (${agent.name}, ${definition.model ?? "inherit"}), loaded ${knowledge.length} knowledge file(s)…`);

  let result = null, delegated = false;
  for await (const message of query({ prompt: `Use the ${agent.name} agent to answer this question:\n\n${opts.question}`, options })) {
    if (message.type === "assistant" && !message.parent_tool_use_id) {
      for (const block of message.message?.content ?? []) {
        if (block.type === "tool_use" && block.name === "Agent" && block.input?.subagent_type === agent.name) {
          delegated = true;
          console.error(`→ delegated to ${agent.name}`);
        }
      }
    }
    if (message.type === "result") result = message;
  }

  if (!result) { console.error("No result received."); process.exit(1); }
  if (result.subtype !== "success") {
    console.error(`Run ended with ${result.subtype}${result.errors ? `: ${JSON.stringify(result.errors)}` : ""}`);
    process.exit(1);
  }
  if (!delegated) console.error("Warning: the main thread did not delegate to the agent; the answer below may not be the agent's.");
  console.log(result.result);
  console.error(`\n(cost: $${(result.total_cost_usd ?? 0).toFixed(4)}, turns: ${result.num_turns})`);
}

main().catch((err) => { console.error(err?.message ?? err); process.exit(1); });
