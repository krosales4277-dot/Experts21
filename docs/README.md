# Miami Specialty Sourdough Shop: Research Index

Background research on opening a specialty sourdough bakery in Miami, Florida. It is written as shared context for the team of expert agents that comes next. Each file covers one topic and ends with **open questions** that the matching expert agent should pick up.

- **Research date:** 2026-11-27
- **Scope:** Miami-Dade County, with the City of Miami as the default municipality. Miami Beach, Coral Gables and other cities have their own business tax and zoning offices.
- **Method:** Desk research from public web sources: U.S. Census, BLS, GMCVB, Florida statutes and agency pages, Miami New Times, The Real Deal, Time Out and industry blogs. Sources are linked at the end of each file.

## How to read these docs

Every figure is tagged by how much to trust it:

| Tag | Meaning |
|---|---|
| **[Sourced]** | Taken from a cited primary or reputable secondary source. |
| **[Mixed]** | Sources disagree, or the source is a vendor blog or an undated listing. |
| **[Estimate]** | Our own working assumption, made to fill a gap. Validate it before using it in a financial model. |

Figures go stale quickly. Confirm rents, fees, wages and competitor status before any real commitment.

## Topics

| # | File | What it covers |
|---|---|---|
| 1 | [01-market-overview.md](01-market-overview.md) | Miami demographics, tourism, sourdough and artisan-bread demand, the local food-business climate |
| 2 | [02-target-customers.md](02-target-customers.md) | Customer segments, what each one buys, where they live, price tolerance |
| 3 | [03-competitors.md](03-competitors.md) | Local sourdough and artisan bakeries, chains, new entrants, white space |
| 4 | [04-startup-costs.md](04-startup-costs.md) | Three launch paths (cottage, small storefront, full build-out) with cost ranges |
| 5 | [05-operating-costs.md](05-operating-costs.md) | Rent, ingredients, labor, unit economics, sample P&L |
| 6 | [06-permits-and-licenses.md](06-permits-and-licenses.md) | State, county and city permits, cottage food law, sales tax, food-safety certification |
| 7 | [07-staffing.md](07-staffing.md) | Roles, wages, schedules, hiring and employment-law basics |
| 8 | [08-marketing.md](08-marketing.md) | Positioning, channels, launch plan, seasonality |
| 9 | [09-risks.md](09-risks.md) | The biggest risks, ranked, with mitigations |

## Executive summary

1. **Demand is real, but so is the competition.** Miami-Dade has 2.8M residents and 28.3M visitors a year, who spent $23B in 2025. Sourdough is a growing US category (about $8.6B in 2025, roughly 4% CAGR). Zak the Baker already owns the "Miami sourdough" name, though, and well-funded entrants such as Levain, Paris Baguette, Honey Veil and Caracas Bakery are expanding in 2026.
2. **Occupancy is the deciding cost.** Retail and restaurant asking rents run from the mid-$30s per sq ft in Little Havana to $60–100+ in Wynwood. Summer 2025 and 2026 brought waves of Miami restaurant closures, with rent and insurance among the reasons owners gave. Keep rent at or under about 10% of sales.
3. **Start small and prove demand first.** Florida's cottage food law allows home-baked bread sales of up to $250k a year, including online orders and shipping within Florida, but no wholesale. A cottage or pop-up phase, followed by a commissary or small storefront, is the lowest-risk path. Honey Veil and Domaselo both grew this way.
4. **The permit path depends on the format.** A take-out retail bakery is generally permitted by FDACS (fees capped at $650). Adding seating or prepared food can bring in DBPR and changes how sales tax applies. You also need a county and a city Business Tax Receipt, a Certificate of Use, and building and fire sign-offs.
5. **Labor is overnight, skilled and getting more expensive.** Florida's minimum wage reached $15/hr on 2026-09-30. Miami bakers averaged about $16–18/hr in BLS data, and a skilled head baker costs well above that.
6. **Main risks:** rent and lease terms, the summer slowdown, hurricanes and power loss (protect the starter), heat and humidity affecting fermentation, insurance costs, input price swings, and losing on brand to established players.

## Expert-agent roster

The full advisory team (27 agents: 25 domain experts, an orchestrator and a meta agent) and the 39 shared skills, with the agents that use each one, are in **[expert-roster.md](expert-roster.md)**. They are built as Claude Code subagents in `.claude/agents/` and skills in `.claude/skills/`. See the root `CLAUDE.md` for how to use the team, **[how-to-talk-to-your-experts.md](how-to-talk-to-your-experts.md)** for example prompts, and **[agent-brains.md](agent-brains.md)** for each agent's model, name and personality. Each agent's own documents go in `knowledge/<agent-name>/`.
