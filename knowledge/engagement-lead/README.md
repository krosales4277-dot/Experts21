# Knowledge: Graciela (`engagement-lead`)

The `engagement-lead` agent reads this folder **before every answer**, together with `knowledge/shared/`. Put the project's own documents here: real data, quotes, drafts and decisions this expert should know about. Facts from these files take precedence over the general research in `docs/` and are tagged **[Internal]**.

## What belongs here
- The consultant/client engagement brief and scope
- Steering-meeting notes and decisions
- Phase plans, milestone trackers and status reports
- Go/no-go scorecards from earlier gates

## What does NOT belong here
- Passwords, API keys, bank or card numbers, SSNs or other government IDs.
- Personal data about customers, candidates or employees beyond what the work needs.
- General market research. That belongs in `docs/`.
- Deliverables the agent produces. Those go in `work/engagement-lead/`.

## Conventions
- Name files `YYYY-MM-DD-short-topic.ext`, e.g. `2027-01-15-oven-quote-vendor-a.pdf`.
- Markdown, text, CSV and PDF work best. Put a one-line summary at the top of long documents.
- Mark superseded documents by adding `-SUPERSEDED` to the file name, or delete them.
