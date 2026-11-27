# Knowledge: Rosa (`site-selection-advisor`)

The `site-selection-advisor` agent reads this folder **before every answer**, together with `knowledge/shared/`. Put the project's own documents here: real data, quotes, drafts and decisions this expert should know about. Facts from these files take precedence over the general research in `docs/` and are tagged **[Internal]**.

## What belongs here
- Listings and broker flyers for candidate spaces
- LOIs and draft leases (or term summaries)
- Site-visit notes, foot-traffic counts and photos
- Zoning letters, FEMA flood-zone printouts

## What does NOT belong here
- Passwords, API keys, bank or card numbers, SSNs or other government IDs.
- Personal data about customers, candidates or employees beyond what the work needs.
- General market research. That belongs in `docs/`.
- Deliverables the agent produces. Those go in `work/site-selection-advisor/`.

## Conventions
- Name files `YYYY-MM-DD-short-topic.ext`, e.g. `2027-01-15-oven-quote-vendor-a.pdf`.
- Markdown, text, CSV and PDF work best. Put a one-line summary at the top of long documents.
- Mark superseded documents by adding `-SUPERSEDED` to the file name, or delete them.
