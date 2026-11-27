# How to Talk to Your Experts

This project has 25 domain experts, an **orchestrator** that coordinates them, and an **agent architect** that maintains the team (see [expert-roster.md](expert-roster.md) and the root `CLAUDE.md`). Start Claude Code in this repository so the agents and skills in `.claude/` load.

## Ask the whole team

The orchestrator reads your question, picks the experts, briefs them, cross-checks their answers and returns **one combined answer**. That answer has a bottom line, numbers with evidence tags, where the experts agreed or disagreed, risks, next steps and a list of the experts consulted.

**Option 1: the slash command (recommended).** Start your message with it:
```
/ask-the-experts Should we start with a cottage-food pop-up or go straight to a storefront?
```

**Option 2: plain language.** Name the orchestrator:
```
Use the orchestrator to answer: what's the biggest risk in our launch plan and how do we reduce it?
```

**Option 3: make the whole session the orchestrator.** Every message then goes to the team:
```bash
claude --agent orchestrator
```

**Option 4: one-shot from a script or terminal** (non-interactive):
```bash
claude -p "/ask-the-experts What would a realistic first-year P&L look like for a 1,500 sq ft take-out bakery?"
```

## Ask one specific agent

Use this when the question clearly belongs to one domain. It's faster and cheaper than the full team.

**Option 1: name the agent in your message.** Claude delegates to it:
```
Use the head-baker subagent to adapt our country loaf schedule for August heat.
```

**Option 2: @-mention the agent.** Type `@`, pick the agent from the list, then write your question:
```
@"tax-accounting-advisor (agent)" Do we charge sales tax on loaves if we add four stools by the window?
```

**Option 3: make a whole session that agent:**
```bash
claude --agent cfo-financial-modeler
```

Agent names to use: `engagement-lead`, `market-customer-analyst`, `competitive-strategist`, `concept-product-strategist`, `head-baker`, `pastry-menu-chef`, `food-safety-qa`, `equipment-kitchen-designer`, `bakery-operations-manager`, `procurement-supply-chain`, `wholesale-b2b-sales`, `retail-cafe-experience`, `retail-tech-ecommerce`, `site-selection-advisor`, `buildout-project-manager`, `cfo-financial-modeler`, `funding-capital-advisor`, `tax-accounting-advisor`, `regulatory-permitting`, `business-attorney`, `hr-employment-advisor`, `brand-creative-director`, `social-media-strategist`, `pr-community-partnerships`, `risk-continuity-advisor`.

## Example prompts that bring several experts together

Each of these touches several domains, so the orchestrator has to coordinate experts and reconcile their numbers. The "likely experts" lists show the routing you can expect. The orchestrator decides the final mix.

### 1. Site decision: "Can we afford this space?"
```
/ask-the-experts We found a 1,600 sq ft second-generation café space in Coral Gables at $55/sq ft NNN, with about $18/sq ft in NNN charges. Can we afford it, what would we need to sell per day to break even, what permits stand between us and opening, and what lease terms should we push for before signing?
```
**Likely experts:** `site-selection-advisor` (lead), `cfo-financial-modeler`, `regulatory-permitting`, `business-attorney`, `risk-continuity-advisor`
**Why it needs coordination:** the break-even and rent-to-sales numbers drive the lease negotiation. The permit path and flood/insurance exposure can turn a "yes" into a "no".

### 2. Launch plan: "Pop-up first, or straight to a storefront?"
```
/ask-the-experts Lay out a 12-month plan that starts with a cottage-food pop-up and ends with a storefront. Include what we're legally allowed to sell in each phase, the demand milestones that tell us we're ready to sign a lease, how much money we need at each step, and how we build an audience before opening.
```
**Likely experts:** `engagement-lead` (lead), `regulatory-permitting`, `market-customer-analyst`, `cfo-financial-modeler`, `funding-capital-advisor`, `social-media-strategist`
**Why it needs coordination:** cottage-law limits (no wholesale, Florida-only shipping) shape the funding and marketing plan. The go/no-go gates tie demand data to the lease decision.

### 3. Menu and pricing: "What should we sell, and for how much?"
```
/ask-the-experts Design our opening menu: 6–8 breads and 4–5 pastries, including a couple of Latin-inspired items. Give a price for each, the cost and margin per item, whether our oven and two bakers can produce it daily, and how we'd label it under the cottage food law for the pop-up phase.
```
**Likely experts:** `concept-product-strategist` (lead), `head-baker`, `pastry-menu-chef`, `cfo-financial-modeler`, `bakery-operations-manager`, `food-safety-qa`
**Why it needs coordination:** prices depend on unit costs, the menu has to fit production capacity, and cottage-phase items must be shelf-stable and properly labeled.

### 4. Summer and hurricane resilience: "How do we survive our first summer?"
```
/ask-the-experts Assume we open in October. Build a plan to get through our first May–September summer slowdown and hurricane season: expected sales dip, cash we need in reserve, wholesale and subscription targets to offset it, staffing adjustments, insurance we must carry, and a storm-day protocol that protects our sourdough starter.
```
**Likely experts:** `risk-continuity-advisor` (lead), `cfo-financial-modeler`, `wholesale-b2b-sales`, `concept-product-strategist`, `hr-employment-advisor`, `head-baker`
**Why it needs coordination:** the reserve depends on the sales dip and the revenue offsets, and the starter and insurance plans have to match the staffing and closure policy.

## Tips for better answers
- **Give experts your documents:** drop real quotes, leases, survey data or decisions into `knowledge/<agent-name>/` (or `knowledge/shared/` for everyone). Agents read their folder before every answer and tag those facts **[Internal]**.
- **Use their names if you like:** "Ask Eleanor (cfo-financial-modeler) …". The full cast is in [agent-brains.md](agent-brains.md).
- **Give the facts you know:** square footage, neighborhood, rent, budget, opening date, menu. Experts use these instead of the research's generic assumptions.
- **Say what you need back:** a number, a recommendation, a plan, a draft (lease redlines, an Instagram calendar, a P&L).
- **Ask for a deliverable** when you want something to keep. Agents save files under `work/<agent-name>/`.
- **Follow up** with the same agent or the orchestrator to drill into one part of the answer.
- **Check the evidence tags.** **[Estimate]** figures are assumptions. Treat legal, tax and insurance items as things to confirm with a licensed professional.
- **Missing an expert?** Ask the meta agent: `/improve-team add a kosher certification advisor`.
