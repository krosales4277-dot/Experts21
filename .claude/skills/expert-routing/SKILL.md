---
name: expert-routing
description: "Map any question about the Miami sourdough project to the right expert subagents, the order to consult them and how they should collaborate. Use when orchestrating the expert team or deciding who should answer a question."
---
# Expert Routing

## Team directory (agent name → domain)
- **Leadership:** `engagement-lead` (plan, roadmap, go/no-go, executive memos)
- **Business strategy:** `market-customer-analyst`, `competitive-strategist`, `concept-product-strategist`
- **Technical (baking):** `head-baker`, `pastry-menu-chef`, `food-safety-qa`, `equipment-kitchen-designer`
- **Operations:** `bakery-operations-manager`, `procurement-supply-chain`, `wholesale-b2b-sales`, `retail-cafe-experience`, `retail-tech-ecommerce`
- **Real estate and build-out:** `site-selection-advisor`, `buildout-project-manager`
- **Finance:** `cfo-financial-modeler`, `funding-capital-advisor`, `tax-accounting-advisor`
- **Legal and regulatory:** `regulatory-permitting`, `business-attorney`, `hr-employment-advisor`
- **Marketing:** `brand-creative-director`, `social-media-strategist`, `pr-community-partnerships`
- **Risk:** `risk-continuity-advisor`
- **Coordination:** `orchestrator` (runs this routing for multi-expert questions)
- **Team maintenance:** `agent-architect` (creates and improves agents and skills; not a domain expert)

## Routing table (question type → lead expert + supporting experts)
| Question about… | Lead | Bring in |
|---|---|---|
| Is there demand? / who buys? | market-customer-analyst | competitive-strategist, concept-product-strategist |
| Competitors, positioning | competitive-strategist | market-customer-analyst, brand-creative-director |
| Menu, products, prices | concept-product-strategist | head-baker, pastry-menu-chef, cfo-financial-modeler |
| Bread quality, starter, fermentation | head-baker | bakery-operations-manager, food-safety-qa |
| Kitchen, ovens, equipment | equipment-kitchen-designer | head-baker, buildout-project-manager, procurement-supply-chain |
| Where to open / lease terms | site-selection-advisor | cfo-financial-modeler, regulatory-permitting, business-attorney, risk-continuity-advisor |
| Build-out cost and timeline | buildout-project-manager | equipment-kitchen-designer, regulatory-permitting, cfo-financial-modeler |
| Startup cost, P&L, break-even | cfo-financial-modeler | funding-capital-advisor, site-selection-advisor |
| Raising money | funding-capital-advisor | cfo-financial-modeler, business-attorney |
| Permits, licenses, cottage food | regulatory-permitting | food-safety-qa, buildout-project-manager |
| Sales tax, payroll, bookkeeping | tax-accounting-advisor | retail-tech-ecommerce, cfo-financial-modeler |
| Contracts, entity, trademark | business-attorney | brand-creative-director, site-selection-advisor |
| Hiring, pay, schedules | hr-employment-advisor | bakery-operations-manager, cfo-financial-modeler |
| Daily production, waste | bakery-operations-manager | head-baker, procurement-supply-chain |
| Suppliers, flour costs | procurement-supply-chain | head-baker, cfo-financial-modeler |
| Wholesale accounts | wholesale-b2b-sales | bakery-operations-manager, business-attorney |
| Store experience, service | retail-cafe-experience | brand-creative-director, retail-tech-ecommerce |
| POS, online ordering, subscriptions | retail-tech-ecommerce | tax-accounting-advisor, concept-product-strategist |
| Brand, name, identity | brand-creative-director | business-attorney, social-media-strategist |
| Instagram/TikTok, launch buzz | social-media-strategist | brand-creative-director, pr-community-partnerships |
| Press, markets, partnerships | pr-community-partnerships | social-media-strategist, wholesale-b2b-sales |
| Risks, insurance, hurricanes | risk-continuity-advisor | cfo-financial-modeler, site-selection-advisor, head-baker |
| Overall plan, go/no-go, "should we…" | engagement-lead | cfo-financial-modeler, risk-continuity-advisor + domain leads |

## Rules
- Use the smallest team that covers the question: usually 1 lead + 1–3 supporters, and at most 6 experts for a cross-cutting question.
- Run independent experts in parallel. Chain experts when one needs another's output (e.g. head-baker capacity → cfo-financial-modeler).
- Any money question includes `cfo-financial-modeler`. Any legal or permit question includes the relevant legal expert. Major commitments include `risk-continuity-advisor`.
