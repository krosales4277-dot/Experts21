---
name: improve-team
description: "Create, review or improve the expert agents and skills in this project. Runs the agent-architect meta agent. Use to add a new expert or skill, fix an underperforming agent, or refresh the team after docs/ research changes."
argument-hint: "[what to create or improve]"
context: fork
agent: agent-architect
background: false
---
Maintain the expert team as requested:

$ARGUMENTS

If no request was given above, run a full quality review: validate the team, score every agent and skill with the `agent-quality-review` rubric, and propose the top 10 improvements without applying them. Otherwise make the requested changes, keep the roster, routing and CLAUDE.md in sync, run the validator, and report what changed.
