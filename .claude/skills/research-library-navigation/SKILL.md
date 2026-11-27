---
name: research-library-navigation
description: "Find, read and cite the Miami sourdough research in docs/, preserving the [Sourced]/[Mixed]/[Estimate] evidence tags. Use at the start of any task about the Miami sourdough shop project, before answering from memory."
---
# Research Library Navigation

The project's research lives in `docs/`. Read the relevant files before answering. Don't answer from memory.

## Map of the library
| File | Use it for |
|---|---|
| `docs/README.md` | Index, executive summary, tag legend |
| `docs/01-market-overview.md` | Census, tourism, category demand, closure climate |
| `docs/02-target-customers.md` | Segments A–D, secondary segments, jobs-to-be-done |
| `docs/03-competitors.md` | Competitor tables, white space |
| `docs/04-startup-costs.md` | Three launch paths and capex ranges |
| `docs/05-operating-costs.md` | Rents by area, COGS, labor, sample P&L |
| `docs/06-permits-and-licenses.md` | Regulators, cottage food law, permit checklist, sales tax |
| `docs/07-staffing.md` | Wages, team grid, scheduling, employment law |
| `docs/08-marketing.md` | Positioning, channels, launch plan, seasonality |
| `docs/09-risks.md` | Ranked risk register, mitigations, go/no-go signals |
| `docs/expert-roster.md` | Who the experts are and which skills they share |

## Procedure
1. Pick the 1–3 files that match the question. Use Grep across `docs/` for specific numbers (e.g. `Grep "per sq ft" docs/`).
2. Quote figures with their tag exactly as written: **[Sourced]**, **[Mixed]** or **[Estimate]**.
3. Cite the file, e.g. `(docs/05-operating-costs.md)`. When the doc cites an external URL, pass that URL along.
4. If the docs contradict each other or are silent, say so. Then use the `web-research-verification` skill. Don't guess.
5. The research is dated **2026-11-27**. Flag any figure that is likely stale (rents, competitor status, fees, wages).

## Don'ts
- Don't upgrade an [Estimate] to a fact.
- Don't drop caveats such as "verify" or "not legal advice" when repeating a figure.
