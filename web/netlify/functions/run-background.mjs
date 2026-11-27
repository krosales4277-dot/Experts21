// Background function: runs one expert, or the whole team through the orchestrator, and writes
// progress to Netlify Blobs. The browser starts it (gets 202 immediately) and polls /api/job.
// Background functions can run for up to 15 minutes, enough for a multi-expert answer.
import { getStore } from "@netlify/blobs";
import { AGENTS, streamAgent, routeQuestion, modelFor } from "../shared/claude.mjs";

export const config = { path: "/api/run", background: true };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_CHARS = 20_000;      // per message
const MAX_MESSAGES = 40;       // per conversation sent to an agent

function store() {
  return getStore({ name: "expert-jobs", consistency: "strong" });
}

function makeSaver(id, job) {
  let timer = null, last = 0;
  const flush = async () => { timer = null; last = Date.now(); job.updatedAt = new Date().toISOString(); await store().setJSON(id, job); };
  return {
    soon() { if (!timer) timer = setTimeout(flush, Math.max(0, 900 - (Date.now() - last))); },
    async now() { if (timer) { clearTimeout(timer); timer = null; } await flush(); },
  };
}

function cleanMessages(messages) {
  if (!Array.isArray(messages) || !messages.length) throw new Error("No messages were sent.");
  const out = messages.slice(-MAX_MESSAGES).map((m) => {
    if (!["user", "assistant"].includes(m?.role) || typeof m.content !== "string" || !m.content.trim()) {
      throw new Error("Invalid message in conversation.");
    }
    return { role: m.role, content: m.content.slice(0, MAX_CHARS) };
  });
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out.at(-1).role !== "user") throw new Error("The last message must be from you.");
  return out;
}

export default async (req) => {
  let body;
  try { body = await req.json(); } catch { return; }
  const id = body?.jobId;
  if (typeof id !== "string" || !UUID.test(id)) return;

  const job = { id, mode: body.mode, agent: body.agent ?? null, status: "running", text: "", steps: [], experts: [],
    error: null, createdAt: new Date().toISOString(), updatedAt: null };
  const save = makeSaver(id, job);
  const step = async (label) => { job.steps.push({ label, at: new Date().toISOString() }); await save.now(); };

  try {
    await save.now();
    const code = process.env.APP_ACCESS_CODE;
    if (code && body.accessCode !== code) throw new Error("Wrong or missing access code. Enter the access code in the app header.");
    if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is not set. Add it in Netlify under Site configuration > Environment variables, then redeploy.");

    if (body.mode === "agent") {
      if (!AGENTS[body.agent]) throw new Error(`Unknown agent: ${body.agent}`);
      const messages = cleanMessages(body.messages);
      await step(`Asking ${AGENTS[body.agent].persona} (${modelFor(body.agent)})`);
      const result = await streamAgent({
        slug: body.agent, messages,
        onText: (t) => { job.text += t; save.soon(); },
      });
      job.text = result.text;
      job.model = result.model;
    } else if (body.mode === "team") {
      const question = String(body.question ?? "").trim().slice(0, MAX_CHARS);
      if (!question) throw new Error("Empty question.");
      const context = (Array.isArray(body.history) ? body.history : []).slice(-3)
        .map((h) => `Q: ${String(h.question).slice(0, 2000)}\nA (summary input): ${String(h.answer).slice(0, 4000)}`).join("\n\n");

      await step(`${AGENTS.orchestrator.persona} (orchestrator) is choosing the experts`);
      const plan = await routeQuestion({ question, context });
      job.framing = plan.framing;
      job.experts = plan.experts.map((e) => ({ agent: e.agent, persona: AGENTS[e.agent].persona, role: AGENTS[e.agent].role,
        model: modelFor(e.agent), why: e.why, brief: e.brief, status: "running", text: "" }));
      await step(`Consulting ${job.experts.map((e) => `${e.persona} (${e.agent})`).join(", ")}`);

      const results = await Promise.allSettled(job.experts.map(async (e) => {
        const r = await streamAgent({
          slug: e.agent,
          messages: [{ role: "user", content:
            `Brief from ${AGENTS.orchestrator.persona}, the orchestrator:\n\n${e.brief}\n\n` +
            `The consultant's original question:\n${question}\n\nAnswer with an Expert Report (format in CLAUDE.md).` }],
          onText: (t) => { e.text += t; save.soon(); },
        });
        e.text = r.text; e.status = "done"; save.soon();
        return r;
      }));
      results.forEach((r, i) => { if (r.status === "rejected") { job.experts[i].status = "error"; job.experts[i].text = `Error: ${r.reason?.message ?? r.reason}`; } });
      if (!job.experts.some((e) => e.status === "done")) throw new Error("None of the experts could answer. " + job.experts.map((e) => e.text).join(" "));

      await step(`${AGENTS.orchestrator.persona} is combining the reports`);
      const reports = job.experts.map((e) =>
        `## Report from ${e.persona} (${e.agent}) ${e.status === "done" ? "" : "[FAILED]"}\n\n${e.text}`).join("\n\n---\n\n");
      const result = await streamAgent({
        slug: "orchestrator",
        messages: [{ role: "user", content:
          `SYNTHESIS STEP. The app has run the experts you chose. Merge their reports into one answer for the consultant, ` +
          `using your Final answer format. Attribute points to the experts by name and agent; don't invent input from experts ` +
          `who weren't consulted or whose report failed.\n\n` +
          (context ? `Earlier in this conversation:\n${context}\n\n` : "") +
          `The consultant's question:\n${question}\n\nYour framing: ${plan.framing}\n\n${reports}` }],
        onText: (t) => { job.text += t; save.soon(); },
      });
      job.text = result.text;
      job.model = result.model;
    } else {
      throw new Error(`Unknown mode: ${body.mode}`);
    }
    job.status = "done";
    await step("Done");
  } catch (err) {
    job.status = "error";
    job.error = err?.status ? `Claude API error ${err.status}: ${err.message}` : (err?.message ?? String(err));
    await save.now().catch(() => {});
  }
};
