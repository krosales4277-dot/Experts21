---
name: pricing-strategy
description: "Set retail, wholesale and subscription prices from unit costs, competitor benchmarks and willingness to pay. Use when pricing loaves, pastries, coffee, wholesale accounts or bread-share subscriptions."
---
# Pricing Strategy

## Inputs
- Unit cost (`recipe-costing-unit-economics`): a 900 g loaf is about $1.20–2.20 in ingredients + packaging **[Estimate]**
- Benchmarks (`competitor-benchmarking`): Zak historically about $6/loaf (dated) **[Sourced, stale]**. Miami artisan loaves likely $9–14 now **[Estimate]**
- Willingness to pay (`customer-research-surveys`)

## Rules of thumb [Estimate]
- **Retail bread:** price for 12–20% COGS. A tiered ladder: accessible country loaf ($8–9), core loaves ($10–12), specialty/whole-grain/inclusion loaves ($12–15).
- **Pastry:** target 25–35% COGS, because labor is heavy. Price by comparison with the croissant benchmarks.
- **Wholesale:** about 50–60% of retail. Minimum order and delivery-day rules. Volume tiers.
- **Subscriptions:** a 5–10% discount for a prepaid month or season. Price at least the cost plus the waste you avoid.
- **Coffee/drinks:** match neighborhood café prices. Remember they are taxable (see `florida-sales-payroll-tax`).
- Review prices quarterly against flour and butter costs. Use small, regular increases rather than big jumps.

## Procedure
1. Build a price-cost-margin table per SKU.
2. Check each price against the competitor band and the survey price ceiling.
3. Model the mix effect on blended COGS (target ≤25–28% overall).
4. Recommend prices, the expected margin per SKU, and test prices for pop-ups.

## Output
SKU table: cost | price | margin % | benchmark | rationale.
