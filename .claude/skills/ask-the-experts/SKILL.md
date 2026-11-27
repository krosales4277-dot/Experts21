---
name: ask-the-experts
description: "Ask the Miami sourdough expert team a question. Runs the orchestrator, which brings in the right experts and returns one combined answer. Use for any business, baking, finance, legal, operations or marketing question about the sourdough shop."
argument-hint: "[question]"
context: fork
agent: orchestrator
background: false
---
Answer this question for the consultant using the expert team:

$ARGUMENTS

Follow your orchestration process: frame the question, route it to the right experts with the `expert-routing` skill, brief them with self-contained tasks, run them (in parallel where independent), cross-check conflicts, and return one combined answer in your final answer format. If no question was given above, ask what the consultant wants to know and list 5 example questions.
