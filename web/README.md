# Experts21 web app

A React web app for talking to the Miami sourdough expert team:

- **Sidebar:** every agent from `.claude/agents/`, grouped by domain, with its name, role, model (opus / sonnet / haiku) and voice. Hover for its working style. Search filters the list.
- **Chat window:** chat with one expert at a time. The header shows the expert's personality, knowledge files, research docs and skills. Conversations are kept in your browser.
- **Ask the whole team:** sends the question to Marisol, the orchestrator. She picks 1–4 experts and writes each a brief, the app runs them in parallel, and she merges their reports into one answer. You can expand each expert's report while it's being written.

Your Claude API key stays on the server. The browser only calls Netlify Functions, which call the Claude API with the key from the `ANTHROPIC_API_KEY` environment variable.

## How it works

```
Browser (React, web/src)                      Netlify Functions (web/netlify/functions)
 ├─ POST /api/run   ───────────────────────►  run-background.mjs (background, up to 15 min)
 │                                               ├─ calls the Claude API (key from ANTHROPIC_API_KEY)
 │                                               └─ writes progress to Netlify Blobs ("expert-jobs" store)
 ├─ GET  /api/job?id=… (every second) ──────►  job.mjs  → reads the progress from Netlify Blobs
 └─ GET  /api/health ───────────────────────►  health.mjs → "is the key set?" (never the key itself)
```

- **Build time:** `scripts/build-data.mjs` reads `../.claude/agents`, `../.claude/skills`, `../knowledge`, `../docs` and `../CLAUDE.md`. For each agent it writes one system prompt containing:
  - the agent's own instructions and personality;
  - the project rules in `CLAUDE.md`;
  - the skills it preloads;
  - its primary research docs;
  - the text of everything in its knowledge folder and `knowledge/shared/`, with PDFs converted to text.

  Prompts go into `netlify/shared/generated/prompts.json`, which only the server functions bundle. The browser gets only names and metadata (`src/generated/agents.json`). Both files are generated, not committed.
- **Models:** each agent's `model:` maps to `claude-opus-5-5`, `claude-sonnet-5-5` or `claude-haiku-5-5`. You can override a family with the `MODEL_OPUS`, `MODEL_SONNET` or `MODEL_HAIKU` environment variables.
- **Caching:** each agent's system prompt is sent with prompt caching, so follow-up questions to the same expert within a few minutes cost much less.
- **Refusal fallbacks:** Opus 5.5 and Sonnet 5.5 calls enable server-side refusal fallbacks (`fallbacks: "default"`). If the model declines a request on safety grounds, the API retries it on a fallback model in the same call. Haiku has no server-side fallback. If a reply is declined anyway, the app says so.
- **Why background jobs:** a normal Netlify Function stops after 60 seconds, and a team question makes several Claude calls that can take a few minutes. Background functions can run for 15 minutes. The app polls once a second, so answers still appear as they're written.
- **No tools in the web app:** experts can't browse the web or save files here. Their prompts tell them so, and they flag what should be verified. Use Claude Code with this repo for tool-using work.

## Deploy to Netlify (step by step)

You need a GitHub account with this repository, a Netlify account (the free plan works) and an Anthropic API key.

1. **Get an API key.** Go to [console.anthropic.com](https://console.anthropic.com/) → **API Keys** → **Create Key**, and copy it (it starts with `sk-ant-`). Make sure your account has credit.
2. **Create the site.** In Netlify, go to **Add new project** → **Import an existing project** → **GitHub**, then authorize Netlify and pick this repository.
3. **Leave the build settings alone.** Netlify reads `netlify.toml` at the repository root:
   - base directory `web`;
   - build command `npm run build`;
   - publish directory `dist`;
   - functions directory `netlify/functions`;
   - Node 22.

   Choose the `main` branch.
4. **Add your API key before the first deploy.** On the same screen, open **Add environment variables** (or after creating the site: **Site configuration** → **Environment variables** → **Add a variable**):
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** your `sk-ant-…` key
   - **Scopes:** at least **Functions**
   - Mark it as a secret if Netlify offers the option.
5. **Strongly recommended: add an access code.** Without one, anyone who finds your site's URL can spend your API credit. Add a second variable:
   - **Key:** `APP_ACCESS_CODE`
   - **Value:** a password you choose

   The app then shows an "Access code" box, and requests without the right code are refused before any Claude call.
6. **Deploy.** Click **Deploy**. The build takes about a minute; the log shows `build-data: 27 agents …` and then the Vite build.
7. **Check it.** Open the site URL:
   - The sidebar should list the experts.
   - If you see "ANTHROPIC_API_KEY isn't set", add the variable (step 4) and use **Deploys** → **Trigger deploy** → **Deploy site**. Functions only pick up new variables after a redeploy.
8. **Ask something.** Pick an expert, for example Lourdes (Bakery Operations Manager), and send a question. Or click **Ask the whole team**.

### After deploying
- **Updating experts or knowledge:** push to `main`. Netlify rebuilds when anything changes in `web/`, `.claude/`, `knowledge/`, `docs/`, `CLAUDE.md` or `netlify.toml` (the `ignore` rule in `netlify.toml`). New knowledge files are baked into the prompts at build time.
- **Logs:** go to **Logs** → **Functions** → `run-background` to see errors from Claude calls.
- **Stored jobs:** every question and answer is saved as a job in the site's Netlify Blobs store, `expert-jobs`, so the browser can poll it. You can delete old entries under **Blobs** in the Netlify UI.
- **Changing the key or access code:** edit the variable, then trigger a redeploy.

## Run it on your computer

You need Node 22 and the Netlify CLI, which runs the functions and the Blobs store locally. From the repository root:

```bash
npm install -g netlify-cli
```

```bash
cd web && npm install && cd ..
```

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

```bash
netlify dev
```

Then open the URL it prints (usually http://localhost:8888). Running only `npm run dev` inside `web/` starts the front end without the functions: the sidebar works, but the app shows "The API functions aren't reachable".

Build without deploying:

```bash
cd web && npm run build
```

## Costs
Each message is one Claude call with the expert's full prompt, which is roughly 8,000–22,000 tokens. Caching makes repeat calls to the same expert cheaper.

A team question makes 2 orchestrator calls (route and synthesize) plus one call per expert, so 3–6 calls, mostly on Opus and Sonnet. Watch your usage at [console.anthropic.com](https://console.anthropic.com/). To cut costs, set `MODEL_OPUS=claude-sonnet-5-5` in Netlify.

## Files
| Path | What it is |
|---|---|
| `../netlify.toml` | Netlify build settings (base `web`, functions, Node version, rebuild rule) |
| `scripts/build-data.mjs` | Build-time reader for agents, skills, knowledge and research |
| `netlify/functions/run-background.mjs` | Background job: one expert, or the whole team via the orchestrator |
| `netlify/functions/job.mjs` | Progress endpoint the browser polls |
| `netlify/functions/health.mjs` | Reports whether the key and access code are configured |
| `netlify/shared/claude.mjs` | Claude API calls: model mapping, caching, streaming, routing schema |
| `src/` | React app (sidebar, chat window, team progress) |
