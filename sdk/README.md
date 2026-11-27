# Ask Victor (Claude Agent SDK)

`ask-victor.mjs` asks the **bakery-operations-manager** expert a question from the command line, using the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) for TypeScript/Node.js, and prints the answer.

> In the project's agent file this expert's persona is named **Lourdes**. "Victor" is the name used for the exported Claude.ai skill. Both are the same `bakery-operations-manager` agent.

## What the script does
1. **Loads the agent** from `../.claude/agents/bakery-operations-manager.md`: the YAML frontmatter (description, tools, model, skills) plus the system prompt.
2. **Loads its knowledge folder**: every file in `../knowledge/bakery-operations-manager/` and `../knowledge/shared/`. Text files are read directly; PDFs are converted to text with `pdftotext` if it is installed (otherwise the agent opens them itself). The text is appended to the agent's prompt, capped at 80,000 characters per file.
3. **Registers it as a programmatic subagent** through the SDK `agents` option. Per the [SDK subagents docs](https://code.claude.com/docs/en/agent-sdk/subagents), this overrides the file-based agent of the same name. It also sets `settingSources: ["project"]` so `CLAUDE.md` and the agent's 11 preloaded skills from `../.claude/skills/` load.
4. **Invokes it explicitly.** The main thread is a relay that delegates your question to `bakery-operations-manager` and prints its report verbatim. The agent runs on its own model (`sonnet`).

The run is read-only. Only Read, Grep, Glob, Skill, WebSearch, WebFetch, `pdftotext` and the Agent tool are pre-approved, and `permissionMode: "dontAsk"` denies everything else, including Write and Edit.

## Requirements
- Node.js 18 or later (tested on Node 22)
- An Anthropic API key from [console.anthropic.com](https://console.anthropic.com/)
- Optional: `pdftotext` (from Poppler), so PDF knowledge files are pre-loaded as text
  - macOS: `brew install poppler`
  - Debian/Ubuntu: `sudo apt-get install poppler-utils`

## Install
Run from the repository root:

```bash
cd sdk
```

```bash
npm install
```

## Set your API key
macOS / Linux:

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

Windows PowerShell:

```powershell
$env:ANTHROPIC_API_KEY = "sk-ant-..."
```

## Run
Ask a question (quote it):

```bash
node ask-victor.mjs "Should we use the BBread recipe as our main sourdough recipe? What are the top three things to change?"
```

The answer prints to stdout. Progress, delegation and cost go to stderr, so you can save just the answer:

```bash
node ask-victor.mjs "Draft a production schedule for 220 loaves a day" > answer.md
```

## Check the setup without spending API credits
`--dry-run` loads the agent and its knowledge files, then starts an SDK session that registers the agent and reports back, without sending your question to the model:

```bash
node ask-victor.mjs --dry-run "test question"
```

Expected output ends with:

```
SDK session:  34 agents registered; bakery-operations-manager present (model: sonnet)
Dry run only: no question was sent to the model.
```

## Options
| Option | Default | Meaning |
|---|---|---|
| `--dry-run` | off | Load and verify everything; no question sent to the model |
| `--agent NAME` | `bakery-operations-manager` | Ask any other agent in `.claude/agents/`, e.g. `--agent head-baker` (it uses `knowledge/NAME/`) |
| `--main-model MODEL` | `sonnet` | Model for the relay thread. The agent itself always uses the `model` in its file |

## Troubleshooting
- **`ANTHROPIC_API_KEY is not set`**: export the key in the same terminal before running.
- **`Agent file not found`**: run the script from inside `sdk/` or call it by path, and check the agent name.
- **"did not delegate" warning**: the relay answered without calling the agent. Re-run it, or use a stronger `--main-model`.
- **Large knowledge folders**: each file is capped at 80,000 characters. Put a short summary at the top of long documents.
