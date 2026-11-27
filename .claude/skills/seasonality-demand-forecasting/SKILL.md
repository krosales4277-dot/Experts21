---
name: seasonality-demand-forecasting
description: "Forecast daily, weekly and monthly demand for a Miami bakery, including the Nov–Apr peak, the May–Sept summer slowdown, holidays and hurricane disruptions. Use for production plans, staffing, cash-flow models and marketing calendars."
---
# Seasonality & Demand Forecasting

## Known patterns
- Tourist and snowbird peak Nov–Apr; Art Basel in early December **[Sourced]**
- Summer slowdown May–Sept: restaurant closures in 2025 and expected again in 2026 **[Sourced]**
- Hurricane season June 1–Nov 30: storm days mean closures, then pre-storm buying spikes **[Estimate]**
- Day of week: weekends heaviest for retail. Wholesale is steady Tue–Sat **[Estimate]**

## Default seasonal index [Estimate, replace with data]
Jan 1.10 · Feb 1.15 · Mar 1.15 · Apr 1.05 · May 0.95 · Jun 0.85 · Jul 0.80 · Aug 0.80 · Sep 0.82 · Oct 0.95 · Nov 1.08 · Dec 1.30

## Procedure
1. Start from baseline daily units by channel (retail, wholesale, subscription, pre-order).
2. Apply the monthly index to retail and café only. Wholesale gets a lighter index; subscriptions stay flat.
3. Add holiday spikes: Thanksgiving, Christmas/Nochebuena, New Year, Three Kings (Jan 6), Mother's Day, Easter.
4. Add a hurricane scenario: lose 3–5 trading days in Aug–Oct.
5. Once you have POS history, use a trailing 4-week average × seasonal index, and keep the forecast error below 10%.

## Output
A monthly forecast table by channel with assumptions, plus a daily production par for the next 2 weeks.
