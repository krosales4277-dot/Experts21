// Browser-side API helpers. The browser never sees the Claude API key: it only talks to the
// Netlify Functions at /api/run (background job), /api/job (poll) and /api/health.

export async function getHealth() {
  try {
    const r = await fetch("/api/health", { cache: "no-store" });
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null; // e.g. running `vite` without Netlify Functions
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Start a job and poll it until it finishes. onUpdate(job) is called with every new state.
 * payload: { mode: "agent", agent, messages } or { mode: "team", question, history }
 */
export async function runJob(payload, { accessCode, onUpdate, signal }) {
  const jobId = crypto.randomUUID();
  const r = await fetch("/api/run", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...payload, jobId, accessCode }),
    signal,
  });
  if (r.status !== 202 && !r.ok) throw new Error(`Could not start the request (HTTP ${r.status}). Are the Netlify Functions deployed?`);

  const started = Date.now();
  let missing = 0;
  while (true) {
    if (signal?.aborted) throw new DOMException("Stopped", "AbortError");
    await sleep(1000);
    const res = await fetch(`/api/job?id=${jobId}`, { cache: "no-store", signal });
    if (res.status === 404) {
      if (++missing > 30) throw new Error("The background job never started. Check the function logs in Netlify.");
      continue;
    }
    if (!res.ok) throw new Error(`Polling failed (HTTP ${res.status}).`);
    const job = await res.json();
    onUpdate?.(job);
    if (job.status === "done" || job.status === "error") return job;
    if (Date.now() - started > 16 * 60 * 1000) throw new Error("Timed out after 16 minutes.");
  }
}
