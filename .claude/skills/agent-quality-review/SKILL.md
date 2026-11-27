---
name: agent-quality-review
description: "Evaluate and improve existing expert agents and skills: test them on realistic questions, find gaps, overlaps, vague descriptions or stale facts, and propose or apply fixes. Use when an agent gives weak answers, when research in docs/ changes, or for periodic team reviews."
---
# Agent Quality Review

## Review rubric (score 1–5 each)
| Dimension | What good looks like |
|---|---|
| Trigger clarity | The `description` says exactly when to use the agent/skill, with keywords users actually say |
| Scope | No large overlap with another agent; clear hand-offs |
| Grounding | Cites docs/ with evidence tags; no invented numbers |
| Freshness | Facts match the current docs/; dated items flagged |
| Actionability | Procedures and output formats are concrete |
| Concision | No padding; skill body well under 500 lines |
| Wiring | Agent preloads the skills its work needs; routing table up to date |
| Brain fit | `model` matches the work (opus judgment / sonnet specialist / haiku lookups); haiku agents escalate judgment |
| Knowledge use | Agent reads `knowledge/<agent-name>/` and `knowledge/shared/` first and tags [Internal] facts |
| Persona | Distinct name and voice that help rather than distract; rules unaffected |

## Procedure
1. Run `python3 .claude/skills/agent-and-skill-authoring/scripts/validate_team.py` for structural issues.
2. Pick 2–3 realistic test questions per agent (e.g. "What rent can we afford at $900k sales?" for `cfo-financial-modeler`). Delegate them and read the answers.
3. Score against the rubric. Note failures with evidence (a quote from the answer).
4. Diff the agent and skill facts against `docs/` (Grep for the numbers).
5. Propose fixes: description rewrite, skill addition/removal, body edits, merge or split.
6. Apply the fixes when asked, re-validate, and record what changed in the summary.

## Signals to act on
Repeated "I don't know" or generic answers → missing skill or research. Two agents giving conflicting numbers → move the shared fact into one skill. An agent never chosen by the orchestrator → description or routing problem.

## Output
A scorecard table (agent/skill × dimension), top issues, proposed edits (file, old, new) and validation results.
