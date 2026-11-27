---
name: financial-modeling
description: "Build startup budgets, monthly P&L, cash flow, break-even and best/base/worst scenarios for the Miami sourdough shop. Use for any question about cost, profitability, funding need, rent affordability or whether an option pays off."
---
# Financial Modeling & Scenario Analysis

## Anchors from research
- Startup: cottage $5–20k; second-gen storefront $250–700k (planning midpoint about $400–450k); raw build-out $600k–1.2M+ **[Estimate]** (`docs/04`)
- Sample P&L at $900k sales: COGS 25%, labor 32%, occupancy 11%, utilities 5%, other 14%, EBITDA ≈13%, pre-tax 5–7% **[Estimate]** (`docs/05`)
- Rent ≤10% of sales; benchmark split ~30/30/30 food/labor/rent+other **[Sourced]**
- Food business net margin often 3–5% **[Mixed]**

## Model structure (build in a spreadsheet or Python; save under `work/finance/`)
1. **Assumptions tab:** units/day by channel, prices, COGS % by category, wage grid, rent + NNN, utilities, insurance, marketing %, processing %, seasonality index, capex, financing terms.
2. **Startup budget:** by line with contingency (≥10%).
3. **Monthly P&L:** 36 months, with a ramp-up curve (e.g. 60% → 100% over 6–9 months).
4. **Cash flow:** capex, debt service, working capital, minimum cash balance.
5. **Break-even:** daily loaves/sales needed; rent as % of sales.
6. **Scenarios:** base, downside (sales −25%, rent +10%, flour +20%), upside.

## Rules
- Show formulas and assumptions. Tag every input with its evidence tag.
- Don't present an output more precisely than its inputs justify; round to $1k.
- Report: funding need, months to break-even, minimum cash point, rent/sales %, EBITDA %.
