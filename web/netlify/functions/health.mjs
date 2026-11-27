// Tells the browser whether the server is configured, without revealing any secret.
import { MODEL_IDS } from "../shared/claude.mjs";

export const config = { path: "/api/health" };

export default async () =>
  Response.json(
    {
      apiKeyConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
      accessCodeRequired: Boolean(process.env.APP_ACCESS_CODE),
      models: MODEL_IDS,
    },
    { headers: { "cache-control": "no-store" } },
  );
