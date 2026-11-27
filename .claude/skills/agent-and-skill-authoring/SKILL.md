---
name: agent-and-skill-authoring
description: "Create new Claude Code project subagents (.claude/agents/*.md) and skills (.claude/skills/[name]/SKILL.md) for this expert team, following the official format and team conventions, and keep the roster and CLAUDE.md in sync. Use when adding, renaming, splitting or merging agents or skills."
---
# Agent & Skill Authoring

## Official formats (Claude Code docs: sub-agents, skills)
**Subagent:** `.claude/agents/<name>.md`, starting with YAML frontmatter on line 1.
- Required: `name` (lowercase-hyphenated, unique, no `:`), `description` (when to delegate; keep it short, because all descriptions share a 15k-token budget).
- Used here: `tools` (allowlist), `skills` (list of skill names to **preload**; full content is injected at startup; at most 32), `color`, optionally `model`, `effort`, `maxTurns`, `memory`.
- The body is the agent's system prompt. CLAUDE.md also loads for subagents.
- To let an agent delegate, include `Agent` in `tools`. Nesting depth defaults to 3 layers.

**Skill:** `.claude/skills/<skill-name>/SKILL.md`.
- Frontmatter: `name` (= directory name), `description` (what + when; key use case first; ≤1,536 chars combined with `when_to_use`).
- Never set `disable-model-invocation: true` on a skill that agents preload: that blocks preloading.
- Keep the body concise (<500 lines). Put long references in supporting files in the skill folder and link them.

## Team conventions
1. Agent body sections: Role · Mission · Primary research · How you work · Focus areas · Hand-offs (who to defer to) · Output (use the Expert Report format from CLAUDE.md).
2. Every expert preloads `research-library-navigation` and `web-research-verification`.
3. Expert tools: `Read, Grep, Glob, Write, Edit, Bash, WebSearch, WebFetch, Skill`. Only coordinators get `Agent`.
4. Shared knowledge goes in a skill, not copied into several agents.
5. Keep evidence tags and "not legal/tax advice" caveats.

## Checklist when adding or changing
1. Check for overlap with existing agents and skills (Grep `.claude/`). Prefer extending a skill over making a near-duplicate.
2. Write or modify the files.
3. Update `expert-routing` (directory + routing table), `docs/expert-roster.md` (role and skill tables) and the CLAUDE.md team table.
4. Run `python3 .claude/skills/agent-and-skill-authoring/scripts/validate_team.py` and fix every error.
5. Optionally run `claude plugin validate .claude/agents` and `claude plugin validate .claude/skills`.
6. Summarize the changes and why.

## Templates
See [templates.md](templates.md).
