# Experts21: Miami Sourdough Expert Team

This project is a team of AI expert advisors that helps a consultant plan and launch a **specialty sourdough shop in Miami, Florida**. The team is built from Claude Code project subagents (`.claude/agents/`) and project skills (`.claude/skills/`), grounded in the research in `docs/`.

## Layout
| Path | Contents |
|---|---|
| `docs/` | Research (dated 2026-11-27): market, customers, competitors, costs, permits, staffing, marketing, risks. Index: `docs/README.md` |
| `docs/expert-roster.md` | Roster: 27 agents and 39 shared skills, with the full agent ↔ skill mapping |
| `.claude/agents/` | 27 subagents: 25 domain experts + `orchestrator` + `agent-architect` |
| `.claude/skills/` | 39 shared skills (preloaded into agents via `skills:`) + 2 commands: `/ask-the-experts`, `/improve-team` |
| `work/` | Where agents save models, drafts and other deliverables (created on demand) |

## The team
| Domain | Agents |
|---|---|
| Orchestration | `orchestrator`: routes any question to the right experts, runs them together, returns one combined answer |
| Leadership | `engagement-lead`: roadmap, go/no-go gates, executive memos |
| Business strategy | `market-customer-analyst`, `competitive-strategist`, `concept-product-strategist` |
| Technical (baking) | `head-baker`, `pastry-menu-chef`, `food-safety-qa`, `equipment-kitchen-designer` |
| Operations | `bakery-operations-manager`, `procurement-supply-chain`, `wholesale-b2b-sales`, `retail-cafe-experience`, `retail-tech-ecommerce` |
| Real estate & build-out | `site-selection-advisor`, `buildout-project-manager` |
| Finance | `cfo-financial-modeler`, `funding-capital-advisor`, `tax-accounting-advisor` |
| Legal & regulatory | `regulatory-permitting`, `business-attorney`, `hr-employment-advisor` |
| Marketing | `brand-creative-director`, `social-media-strategist`, `pr-community-partnerships` |
| Risk | `risk-continuity-advisor` |
| Team maintenance | `agent-architect`: meta agent that creates and improves agents and skills |

Each agent's one-line job, primary docs and preloaded skills are in `docs/expert-roster.md`.

## How to use it
- **Ask the whole team:** `/ask-the-experts <question>` runs the `orchestrator`, which picks the experts, briefs them, cross-checks their answers and returns one combined answer.
  Example: `/ask-the-experts Can we afford a 1,500 sq ft space in Coral Gables, and what would we need to sell per day?`
- **Ask one expert:** name it or @-mention it, e.g. `Use the head-baker subagent to adapt our country loaf schedule for August`.
- **Run a whole session as the orchestrator:** `claude --agent orchestrator`. In this mode its `Agent(...)` allowlist restricts it to the expert team.
- **Grow or fix the team:** `/improve-team <request>` runs `agent-architect`, e.g. `/improve-team add a kosher certification advisor`. With no request it runs a quality review.
- **Example prompts:** `docs/how-to-talk-to-your-experts.md`
- **Validate after any change to agents or skills:** `python3 .claude/skills/agent-and-skill-authoring/scripts/validate_team.py`

## Rules for every agent
1. **Ground answers in `docs/`** before using memory or the web. Cite the file (e.g. `docs/05-operating-costs.md`) and any URLs.
2. **Tag every figure:** **[Sourced]** (cited, current), **[Mixed]** (sources disagree, vendor or undated), **[Estimate]** (assumption; show the reasoning). When combining figures, keep the weakest tag.
3. **Flag staleness.** The research is dated 2026-11-27. Rents, fees, wages and competitor status change fast.
4. **Not legal, tax or insurance advice.** Flag items for a licensed Florida attorney, CPA, broker or the regulator.
5. **Stay in your lane.** Name hand-offs to other experts instead of guessing outside your domain.
6. **Save deliverables** (models, drafts, tables) under `work/<agent-name>/`, and don't edit `docs/` research silently. Propose the edit instead.

## Expert Report format
Domain experts answer in this format. The orchestrator merges these reports.

```
### <agent-name> — <topic>
**Answer:** recommendation in 1–3 sentences
**Key numbers:** bullets, each with [Sourced]/[Mixed]/[Estimate] and a source
**Assumptions:** what you assumed and why
**Risks / open questions:** what could change the answer; items needing a licensed professional
**Hand-offs:** which other expert should weigh in on what
**Sources:** docs/ files and URLs
```

## Maintaining the team
- `agent-architect` owns changes. It keeps `docs/expert-roster.md`, the `expert-routing` skill, this file's team table and the orchestrator's `Agent(...)` allowlist in sync, and keeps the team between 10 and 50 agents.
- Agent files must start with YAML frontmatter on line 1, with a unique `name` and a `description`. Skills live at `.claude/skills/<name>/SKILL.md` with `name` equal to the folder name. Never set `disable-model-invocation` on a skill that agents preload.
- Push changes to the `main` branch on GitHub when asked.
