// Server-only helpers shared by the Netlify Functions. Never imported by the browser bundle.
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import data from "./generated/prompts.json" with { type: "json" };

// Each agent's `model:` alias (from .claude/agents/*.md) maps to the current model in that family.
// Override per family with MODEL_OPUS / MODEL_SONNET / MODEL_HAIKU environment variables in Netlify.
export const MODEL_IDS = {
  opus: process.env.MODEL_OPUS || "claude-opus-5-5",
  sonnet: process.env.MODEL_SONNET || "claude-sonnet-5-5",
  haiku: process.env.MODEL_HAIKU || "claude-haiku-5-5",
};
// Models that accept server-side refusal fallbacks (see README "Refusal fallbacks").
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-sonnet-5-5"]);

export const AGENTS = data.agents;            // slug -> { model, persona, role }
const PROMPTS = data.prompts;                 // slug -> full system prompt (persona, rules, skills, research, knowledge)
export const TEAM_SLUGS = Object.keys(AGENTS).filter((s) => s !== "orchestrator" && s !== "agent-architect");

export function modelFor(slug) {
  return MODEL_IDS[AGENTS[slug]?.model] ?? MODEL_IDS.sonnet;
}

let client;
function getClient() {
  // Reads ANTHROPIC_API_KEY from the environment (set in Netlify > Site configuration > Environment variables).
  client ??= new Anthropic({ maxRetries: 3 });
  return client;
}

function systemFor(slug) {
  const text = PROMPTS[slug];
  if (!text) throw new Error(`Unknown agent: ${slug}`);
  // The system prompt is identical on every call for an agent, so cache it.
  return [{ type: "text", text, cache_control: { type: "ephemeral" } }];
}

/**
 * Stream one agent's answer. Calls onText(delta) for every text chunk.
 * Returns { text, stopReason, model, usage }.
 */
export async function streamAgent({ slug, messages, onText = () => {}, effort = "medium", maxTokens = 16000, extraSystem }) {
  const model = modelFor(slug);
  const system = systemFor(slug);
  if (extraSystem) system.push({ type: "text", text: extraSystem });
  const params = { model, max_tokens: maxTokens, system, messages, output_config: { effort } };

  const stream = FALLBACK_MODELS.has(model)
    ? getClient().beta.messages.stream({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
    : getClient().messages.stream(params);
  stream.on("text", (delta) => onText(delta));
  const message = await stream.finalMessage();

  let text = message.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  if (message.stop_reason === "refusal") {
    const note = `\n\n> The model declined to answer this request${message.stop_details?.category ? ` (category: ${message.stop_details.category})` : ""}. Try rephrasing the question.`;
    text += note; onText(note);
  } else if (message.stop_reason === "max_tokens") {
    const note = "\n\n> The answer hit the length limit and was cut off. Ask a follow-up to continue.";
    text += note; onText(note);
  }
  return { text, stopReason: message.stop_reason, model: message.model, usage: message.usage };
}

const RouteSchema = z.object({
  framing: z.string().describe("One or two sentences: the decision behind the question and what a good answer looks like."),
  experts: z.array(z.object({
    agent: z.string().describe("Agent slug from the list, e.g. cfo-financial-modeler"),
    why: z.string().describe("Why this expert is needed, one sentence"),
    brief: z.string().describe("Self-contained task for this expert: the sub-question, shared assumptions and relevant docs/ files"),
  })),
});

/** Orchestrator routing step: pick 1-4 experts and write a brief for each. */
export async function routeQuestion({ question, context }) {
  const roster = TEAM_SLUGS.map((s) => `- ${s}: ${AGENTS[s].persona}, ${AGENTS[s].role} (${AGENTS[s].model})`).join("\n");
  const content =
    `ROUTING STEP. You can't call the Agent tool in this app: the app runs the experts you pick, in parallel, ` +
    `and then asks you to synthesize their reports.\n\nAvailable experts:\n${roster}\n\n` +
    `Pick the smallest team that covers the question (one lead plus up to three supporters; four at most), ` +
    `using the expert-routing skill. Write each brief so it stands on its own: the expert sees only the brief and the question. ` +
    `Give every expert the same shared assumptions so their numbers line up.\n\n` +
    (context ? `Earlier in this conversation:\n${context}\n\n` : "") +
    `The consultant's question:\n${question}`;
  const response = await getClient().messages.parse({
    model: modelFor("orchestrator"),
    max_tokens: 8000,
    system: systemFor("orchestrator"),
    output_config: { effort: "low", format: zodOutputFormat(RouteSchema) },
    messages: [{ role: "user", content }],
  });
  if (response.stop_reason === "refusal") throw new Error("The orchestrator declined to route this question. Try rephrasing it.");
  const plan = response.parsed_output;
  if (!plan) throw new Error("The orchestrator returned an unreadable routing plan.");
  const seen = new Set();
  plan.experts = plan.experts
    .filter((e) => TEAM_SLUGS.includes(e.agent) && !seen.has(e.agent) && seen.add(e.agent))
    .slice(0, 4);
  if (!plan.experts.length) {
    plan.experts = [{ agent: "engagement-lead", why: "Fallback: no valid expert was selected.", brief: question }];
  }
  return plan;
}
