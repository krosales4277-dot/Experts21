---
name: web-research-verification
description: "Search current public sources, check recency and credibility, and tag every new figure as Sourced, Mixed or Estimate. Use when the docs/ research is silent, stale or conflicting, or a question needs fresh facts (prices, rents, fees, competitor status, laws)."
---
# Web Research & Source Verification

## Procedure
1. State the exact fact you need, with its geography (Miami-Dade / City of Miami / Florida / US) and date.
2. Prefer primary sources: statutes (flsenate.gov), agency pages (FDACS, DBPR, FL DOR, miamidade.gov, miami.gov), Census and BLS, GMCVB, then reputable press (Miami New Times, The Real Deal, Axios Miami, WLRN). Vendor blogs and market-research teasers count as **[Mixed]**.
3. Check the publication date. Anything older than 12 months on rents, fees, wages or competitor status is "possibly stale".
4. Cross-check every important number against a second source when you can.
5. Tag the result:
   - **[Sourced]**: primary or reputable source, current, unambiguous.
   - **[Mixed]**: sources disagree, the source is a vendor, or it is undated.
   - **[Estimate]**: your own assumption. Show the reasoning.
6. Always return the URL with the figure.

## Output snippet
`Fact: … | Value: … | Tag: [Sourced] | Source: <url> (date) | Notes: …`

## Write-back
If a finding materially updates `docs/`, propose the exact edit (file, old text, new text) in your report. Don't silently change the research.
