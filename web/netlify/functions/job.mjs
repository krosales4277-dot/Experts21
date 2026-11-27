// Returns the current state of a job written by run-background. The browser polls this about once a second.
import { getStore } from "@netlify/blobs";

export const config = { path: "/api/job" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async (req) => {
  const id = new URL(req.url).searchParams.get("id");
  if (!id || !UUID.test(id)) return Response.json({ error: "Invalid job id" }, { status: 400 });
  const job = await getStore({ name: "expert-jobs", consistency: "strong" }).get(id, { type: "json" });
  if (!job) return Response.json({ status: "pending" }, { status: 404, headers: { "cache-control": "no-store" } });
  return Response.json(job, { headers: { "cache-control": "no-store" } });
};
