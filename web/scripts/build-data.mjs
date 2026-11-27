// Build-time data generator.
// Reads ../.claude/agents, ../.claude/skills, ../knowledge, ../docs and ../CLAUDE.md and writes:
//   src/generated/agents.json            public metadata for the browser (names, personas, models, files)
//   netlify/shared/generated/prompts.json full system prompts, bundled only into the Netlify Functions
// Run automatically by `npm run build` (prebuild) and `npm run dev` (predev).

import { readFileSync, writeFileSync, readdirSync, existsSync, statSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO = path.resolve(WEB, "..");
const MAX_KNOWLEDGE_CHARS = 120_000; // per file; larger files are truncated with a note
const TEXT_EXT = new Set([".md", ".txt", ".csv", ".tsv", ".json"]);

const DOMAIN_FALLBACK = { orchestrator: "Orchestration", "agent-architect": "Team Maintenance" };
const DOMAIN_ORDER = ["Orchestration", "Leadership", "Business Strategy", "Technical (Baking)", "Operations",
  "Real Estate & Build-Out", "Finance", "Legal & Regulatory", "Marketing", "Risk", "Team Maintenance"];

const read = (p) => readFileSync(p, "utf8");
const rel = (p) => path.relative(REPO, p).split(path.sep).join("/");

function splitFrontmatter(file) {
  const text = read(file);
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${rel(file)}: missing YAML frontmatter`);
  return { fm: parseYaml(m[1]) ?? {}, body: m[2].trim() };
}

async function pdfText(file) {
  const task = getDocument({ data: new Uint8Array(readFileSync(file)), useSystemFonts: true, verbosity: 0 });
  const doc = await task.promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    let line = "", out = [];
    for (const item of content.items) {
      line += item.str;
      if (item.hasEOL) { out.push(line); line = ""; }
    }
    if (line) out.push(line);
    pages.push(`[page ${i}]\n` + out.join("\n").replace(/\n{3,}/g, "\n\n").trim());
  }
  await task.destroy();
  return pages.join("\n\n");
}

async function loadKnowledgeFolder(dir) {
  const files = [];
  if (!existsSync(dir)) return files;
  for (const f of readdirSync(dir).sort()) {
    const full = path.join(dir, f);
    if (!statSync(full).isFile()) continue;
    const ext = path.extname(f).toLowerCase();
    const entry = { path: rel(full), bytes: statSync(full).size, kind: ext.slice(1) || "file", text: null, note: null };
    try {
      if (TEXT_EXT.has(ext)) entry.text = read(full);
      else if (ext === ".pdf") entry.text = await pdfText(full);
      else entry.note = "binary file, not readable as text";
    } catch (e) {
      entry.note = `could not be read (${e.message.split("\n")[0]})`;
    }
    if (entry.text && entry.text.length > MAX_KNOWLEDGE_CHARS) {
      entry.text = entry.text.slice(0, MAX_KNOWLEDGE_CHARS);
      entry.note = `truncated to the first ${MAX_KNOWLEDGE_CHARS.toLocaleString()} characters`;
    }
    files.push(entry);
  }
  return files;
}

const WEB_CONTEXT = `# Web chat environment (read this first)
You are being consulted through the Experts21 web app, not Claude Code. Here you have NO tools: you cannot read files, search the web, start other agents or save files.
- Everything your instructions tell you to read has already been loaded below: your knowledge folders, the project rules (CLAUDE.md), your skills and your primary research. Treat them as already read, and cite them by their file paths.
- Where your instructions say to save a file under work/, put the deliverable in your answer instead.
- Where they say to use web research, answer from what is loaded and list what should be verified, with the evidence tag [Estimate] or "verify".
- Where they name hand-offs to other experts, name them. The user can ask those experts in the app.
- Format answers in Markdown. Use the Expert Report format from CLAUDE.md unless the user asks for something else (for example a quick answer or a draft).`;

async function main() {
  const claudeMd = read(path.join(REPO, "CLAUDE.md"));
  const agentDir = path.join(REPO, ".claude", "agents");
  const sharedKnowledge = await loadKnowledgeFolder(path.join(REPO, "knowledge", "shared"));
  const agents = [], prompts = {};

  for (const f of readdirSync(agentDir).filter((f) => f.endsWith(".md")).sort()) {
    const { fm, body } = splitFrontmatter(path.join(agentDir, f));
    const slug = fm.name;
    const pick = (re) => (body.match(re) || [])[1]?.trim() ?? null;
    const role = pick(/You are (?:the )?\*\*([^*]+)\*\*/);
    const persona = pick(/Your name is \*\*([^*]+)\*\*/) ?? slug;
    const voice = pick(/^- \*\*Voice:\*\* (.+)$/m);
    const style = pick(/^- \*\*Working style:\*\* (.+)$/m);
    const domain = pick(/Domain: ([^.]+(?:\.[^ ][^.]*)?)\./) ?? DOMAIN_FALLBACK[slug] ?? "Other";
    const skills = Array.isArray(fm.skills) ? fm.skills : [];

    // primary research: the docs/ paths listed under "## Primary research", else the research index
    const prSection = (body.split("## Primary research")[1] || "").split("\n## ")[0];
    let primaryDocs = [...prSection.matchAll(/`(docs\/[^`]+\.md)`/g)].map((m) => m[1]);
    if (!primaryDocs.length) primaryDocs = ["docs/README.md"];
    if (slug === "orchestrator" || slug === "agent-architect") primaryDocs = ["docs/README.md", "docs/expert-roster.md"];

    const knowledge = [...await loadKnowledgeFolder(path.join(REPO, "knowledge", slug)), ...sharedKnowledge];

    const skillText = skills.map((s) => {
      const p = path.join(REPO, ".claude", "skills", s, "SKILL.md");
      if (!existsSync(p)) throw new Error(`${slug}: skill ${s} not found`);
      return `## Skill: ${s}\n\n${splitFrontmatter(p).body}`;
    }).join("\n\n");
    const docsText = primaryDocs.map((d) => `## ${d}\n\n${read(path.join(REPO, d))}`).join("\n\n");
    const knowledgeText = knowledge.map((k) =>
      `## ${k.path}${k.note ? ` (${k.note})` : ""}\n\n${k.text ?? "(no text available)"}`).join("\n\n");

    prompts[slug] = [
      WEB_CONTEXT,
      `# Your agent definition\n\n${body}`,
      `# Project rules (CLAUDE.md)\n\n${claudeMd}`,
      `# Your preloaded skills\n\n${skillText || "(none)"}`,
      `# Your primary research (from docs/)\n\n${docsText}`,
      `# Your knowledge folders (knowledge/${slug}/ and knowledge/shared/), already read for you\n\n${knowledgeText || "No knowledge files."}`,
    ].join("\n\n---\n\n");

    agents.push({
      slug, role, persona, voice, style, domain,
      model: fm.model ?? "inherit",
      color: fm.color ?? null,
      description: fm.description,
      skills, primaryDocs,
      knowledge: knowledge.map(({ path: p, bytes, kind, note }) => ({ path: p, bytes, kind, note })),
      promptChars: prompts[slug].length,
    });
  }

  agents.sort((a, b) => (DOMAIN_ORDER.indexOf(a.domain) - DOMAIN_ORDER.indexOf(b.domain)) || a.persona.localeCompare(b.persona));
  const meta = { generatedAt: new Date().toISOString(), count: agents.length, agents };

  mkdirSync(path.join(WEB, "src", "generated"), { recursive: true });
  mkdirSync(path.join(WEB, "netlify", "shared", "generated"), { recursive: true });
  writeFileSync(path.join(WEB, "src", "generated", "agents.json"), JSON.stringify(meta, null, 2));
  writeFileSync(path.join(WEB, "netlify", "shared", "generated", "prompts.json"),
    JSON.stringify({ agents: Object.fromEntries(agents.map((a) => [a.slug, { model: a.model, persona: a.persona, role: a.role }])), prompts }));

  const big = agents.reduce((m, a) => (a.promptChars > m.promptChars ? a : m));
  console.log(`build-data: ${agents.length} agents, ${agents.reduce((n, a) => n + a.knowledge.length, 0)} knowledge file refs; ` +
    `largest prompt ${big.slug} (${big.promptChars.toLocaleString()} chars)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
