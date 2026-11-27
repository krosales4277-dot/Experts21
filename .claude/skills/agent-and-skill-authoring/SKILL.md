---
name: agent-and-skill-authoring
description: "Create new Claude Code project subagents (.claude/agents/*.md) and skills (.claude/skills/[name]/SKILL.md) for this expert team, following the official format and team conventions, and keep the roster and CLAUDE.md in sync. Use when adding, renaming, splitting or merging agents or skills."
---
# Agent & Skill Authoring

## Official formats (Claude Code docs: sub-agents, skills)
**Subagent:** `.claude/agents/<name>.md`, starting with YAML frontmatter on line 1.
- Required: `name` (lowercase-hyphenated, unique, no `:`), `description` (when to delegate; keep it short, because all descriptions share a 15k-token budget).
- Used here: `tools` (allowlist), `skills` (list of skill names to **preload**; full content is injected at startup; at most 32), `color`, `model`; optionally `effort`, `maxTurns`, `memory`.
- `model`: `opus` for deep strategy, legal and finance judgment; `sonnet` for most specialist work; `haiku` for fast, simple lookups (with a rule to escalate judgment calls). A `model` parameter passed at spawn time overrides this, so coordinators shouldn't pass one.
- The body is the agent's system prompt. CLAUDE.md also loads for subagents.
- To let an agent delegate, include `Agent` in `tools`. Nesting depth defaults to 3 layers.

**Skill:** `.claude/skills/<skill-name>/SKILL.md`.
- Frontmatter: `name` (= directory name), `description` (what + when; key use case first; ≤1,536 chars combined with `when_to_use`).
- Never set `disable-model-invocation: true` on a skill that agents preload: that blocks preloading.
- Keep the body concise (<500 lines). Put long references in supporting files in the skill folder and link them.

## Team conventions
1. Agent body sections: Role intro (with "Your name is **X**") · Personality (name, voice, working style; it never overrides rules) · Knowledge folder (read `knowledge/<agent-name>/` and `knowledge/shared/` first, every time; tag [Internal]) · Mission · Primary research · Preloaded skills · Focus areas · How you work (step 1 = read knowledge folders) · Hand-offs · Output (Expert Report format from CLAUDE.md).
2. Every agent has `knowledge/<agent-name>/README.md` listing what documents belong there, and a row in `docs/agent-brains.md` (model, why, name, voice, working style). First names must be unique across the team.
3. Every expert preloads `research-library-navigation` and `web-research-verification`.
4. Expert tools: `Read, Grep, Glob, Write, Edit, Bash, WebSearch, WebFetch, Skill`. Only coordinators get `Agent`.
5. Shared knowledge goes in a skill, not copied into several agents.
6. Keep evidence tags and "not legal/tax advice" caveats.

## Checklist when adding or changing
1. Check for overlap with existing agents and skills (Grep `.claude/`). Prefer extending a skill over making a near-duplicate.
2. Write or modify the files.
3. Update `expert-routing` (directory + routing table), `docs/expert-roster.md` (role and skill tables), `docs/agent-brains.md`, `knowledge/README.md` (folder table) and the CLAUDE.md team table. Create `knowledge/<agent-name>/README.md` for a new agent.
4. Run `python3 .claude/skills/agent-and-skill-authoring/scripts/validate_team.py` and fix every error.
5. Optionally run `claude plugin validate .claude/agents` and `claude plugin validate .claude/skills`.
6. Summarize the changes and why.

## Templates
See [templates.md](templates.md).
