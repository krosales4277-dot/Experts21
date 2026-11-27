# Expert Roster: Miami Specialty Sourdough Shop

The advisory team a consultant needs for this project. Each role is built as a Claude Code project subagent in `.claude/agents/`, and each skill as a project skill in `.claude/skills/<skill-name>/SKILL.md`. See [`CLAUDE.md`](../CLAUDE.md) for how to use the team.

- **Agents:** 27 = 25 domain experts in 9 domains, plus the **Orchestrator** (A26) and the **Agent Architect** meta agent (A27).
- **Skills:** 39 shared skills (S01–S39), preloaded into the agents that use them, plus 2 entry-point commands (`/ask-the-experts`, `/improve-team`).
- **Primary docs** are the research files each agent reads first (e.g. `05` = `05-operating-costs.md`).

## 1. Agents


### Leadership

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A01 | **Engagement Lead (Orchestrator)** | `.claude/agents/engagement-lead.md` | Coordinates all experts, resolves conflicting advice, tracks the plan and produces the consultant's final recommendations and go/no-go call. | README, all |

### Business Strategy

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A02 | **Market & Customer Research Analyst** | `.claude/agents/market-customer-analyst.md` | Sizes the Miami market and defines, validates and prioritizes the customer segments, using demographic, tourism and survey data. | 01, 02 |
| A03 | **Competitive Strategist** | `.claude/agents/competitive-strategist.md` | Maps and benchmarks Miami's sourdough, bakery-café and chain competitors and finds defensible white space for positioning. | 03 |
| A04 | **Concept & Product Strategist** | `.claude/agents/concept-product-strategist.md` | Defines the shop concept, product assortment (loaves, pastry, Latin-sourdough fusion, coffee) and price tiers. | 02, 03, 05 |

### Technical (Baking)

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A05 | **Head Baker & Sourdough Fermentation Expert** | `.claude/agents/head-baker.md` | Designs the bread program, starter management and fermentation schedules adapted to Miami heat and humidity. | 05, 07, 09 |
| A06 | **Pastry & Menu Development Chef** | `.claude/agents/pastry-menu-chef.md` | Develops and scales pastry, laminated and café items, balancing quality, labor and food cost. | 04, 05 |
| A07 | **Food Safety & Quality Assurance Specialist** | `.claude/agents/food-safety-qa.md` | Builds the food-safety plan, labeling and allergen controls, and quality standards that keep the bakery inspection-ready. | 06, 09 |
| A08 | **Bakery Equipment & Kitchen Design Specialist** | `.claude/agents/equipment-kitchen-designer.md` | Specifies ovens, mixers, retarders and the production layout, and gets vendor quotes for new or used equipment. | 04 |

### Operations

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A09 | **Bakery Operations Manager** | `.claude/agents/bakery-operations-manager.md` | Plans daily production, shift flow, inventory and waste control for a reliable, efficient bake every day. | 05, 07, 09 |
| A10 | **Procurement & Supply Chain Specialist** | `.claude/agents/procurement-supply-chain.md` | Sources flour, butter and packaging from several suppliers and manages input-cost volatility and freight into Florida. | 05, 09 |
| A11 | **Wholesale & B2B Sales Manager** | `.claude/agents/wholesale-b2b-sales.md` | Builds the wholesale channel (restaurants, cafés, grocers, hotels): pricing, account pipeline and delivery logistics. | 02, 03, 05 |
| A12 | **Retail & Café Experience Manager** | `.claude/agents/retail-cafe-experience.md` | Designs the front-of-house service model, bilingual customer experience and counter operations. | 02, 07, 08 |
| A13 | **Retail Technology & E-commerce Specialist** | `.claude/agents/retail-tech-ecommerce.md` | Selects and configures POS, online ordering, subscriptions and the customer database, including correct sales-tax settings. | 06, 08 |

### Real Estate & Build-Out

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A14 | **Site Selection & Commercial Real Estate Advisor** | `.claude/agents/site-selection-advisor.md` | Shortlists and evaluates neighborhoods and spaces against rent-to-sales, zoning, flood risk and customer fit. | 01, 02, 05, 09 |
| A15 | **Construction & Build-Out Project Manager** | `.claude/agents/buildout-project-manager.md` | Plans and budgets the build-out and manages contractors, permits and inspections to an opening date. | 04, 06 |

### Finance

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A16 | **CFO / Financial Modeler** | `.claude/agents/cfo-financial-modeler.md` | Owns the startup budget, operating P&L, break-even, cash flow and scenario models that every decision is tested against. | 04, 05, 09 |
| A17 | **Funding & Capital Advisor** | `.claude/agents/funding-capital-advisor.md` | Structures the capital stack (savings, SBA loans, equipment leases, investors, subscription pre-sales) to fund build-out plus runway. | 04, 09 |
| A18 | **Tax & Accounting Advisor** | `.claude/agents/tax-accounting-advisor.md` | Sets up bookkeeping, Florida sales-tax treatment of bakery sales, payroll and reemployment tax, and the tax strategy for the entity. | 06, 07 |

### Legal & Regulatory

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A19 | **Regulatory & Permitting Specialist** | `.claude/agents/regulatory-permitting.md` | Maps and runs the full permit path (cottage food, FDACS/DBPR, BTRs, Certificate of Use, fire, FOG) without costly missteps. | 06 |
| A20 | **Business & Real Estate Attorney** | `.claude/agents/business-attorney.md` | Advises on entity formation, lease negotiation, supplier and wholesale contracts, and trademark protection. | 04, 06, 09 |
| A21 | **HR & Employment Advisor** | `.claude/agents/hr-employment-advisor.md` | Designs roles, pay, schedules, hiring and retention, and keeps the bakery compliant with Florida and federal employment law. | 07 |

### Marketing

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A22 | **Brand & Creative Director** | `.claude/agents/brand-creative-director.md` | Creates the brand name, identity, positioning and bilingual (EN/ES) voice, and directs packaging and visual content. | 08, 02, 03 |
| A23 | **Social Media & Content Strategist** | `.claude/agents/social-media-strategist.md` | Runs Instagram/TikTok growth, pop-up and drop campaigns and the content calendar from pre-launch through steady state. | 08 |
| A24 | **PR, Community & Partnerships Manager** | `.claude/agents/pr-community-partnerships.md` | Secures local press, farmers-market presence, community events and cross-promotions with neighboring businesses. | 08, 03 |

### Risk

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A25 | **Risk, Insurance & Business Continuity Advisor** | `.claude/agents/risk-continuity-advisor.md` | Assesses and mitigates the key risks (rent, seasonality, hurricanes, insurance, key-person) and owns the continuity plan. | 09 |

### Orchestration

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A26 | **Orchestrator** | `.claude/agents/orchestrator.md` | Takes any question, decides which experts to bring in, has them work together, and returns one combined, evidence-tagged answer. | README, expert-roster |

### Team Maintenance

| ID | Role | Agent file | Job description | Primary docs |
|---|---|---|---|---|
| A27 | **Agent Architect (meta agent)** | `.claude/agents/agent-architect.md` | Creates new expert agents and skills and improves existing ones, keeping the roster, routing and CLAUDE.md in sync. | expert-roster |

## 2. Skills and the agents that use them

S01 and S02 are core skills that every agent preloads. The rest are shared specialist skills.

| ID | Skill | Skill folder | What it does | Used by | # |
|---|---|---|---|---|---|
| S01 | **Research Library Navigation** | `research-library-navigation` | Find, read and cite the right files in `docs/`, keeping the Sourced / Mixed / Estimate tags when reusing figures. | All agents | 27 |
| S02 | **Web Research & Source Verification** | `web-research-verification` | Search current public sources, check dates and credibility, and tag each new figure as Sourced, Mixed or Estimate. | All agents | 27 |
| S03 | **Miami Demographic & Tourism Analysis** | `miami-demographics-tourism` | Pull and interpret Census/ACS (ZIP level), GMCVB tourism and neighborhood data for Miami-Dade. | A02 `market-customer-analyst`, A03 `competitive-strategist`, A04 `concept-product-strategist`, A14 `site-selection-advisor`, A22 `brand-creative-director` | 5 |
| S04 | **Customer Research & Survey Design** | `customer-research-surveys` | Design surveys, pop-up tests and interviews; analyze purchase frequency, price ceilings and segment fit. | A02 `market-customer-analyst`, A04 `concept-product-strategist`, A12 `retail-cafe-experience`, A22 `brand-creative-director`, A23 `social-media-strategist` | 5 |
| S05 | **Competitor Benchmarking** | `competitor-benchmarking` | Build and keep up to date a competitor table of location, products, prices, channels and status. | A02 `market-customer-analyst`, A03 `competitive-strategist`, A04 `concept-product-strategist`, A11 `wholesale-b2b-sales`, A16 `cfo-financial-modeler` | 5 |
| S06 | **Pricing Strategy** | `pricing-strategy` | Set retail, wholesale and subscription prices from costs, competitor benchmarks and willingness to pay. | A03 `competitive-strategist`, A04 `concept-product-strategist`, A11 `wholesale-b2b-sales`, A12 `retail-cafe-experience`, A16 `cfo-financial-modeler` | 5 |
| S07 | **Seasonality & Demand Forecasting** | `seasonality-demand-forecasting` | Forecast daily and monthly demand, including the Nov–Apr peak, the summer slowdown and storm disruptions. | A02 `market-customer-analyst`, A09 `bakery-operations-manager`, A11 `wholesale-b2b-sales`, A16 `cfo-financial-modeler`, A23 `social-media-strategist` | 5 |
| S08 | **Financial Modeling & Scenario Analysis** | `financial-modeling` | Build startup budgets, monthly P&L, cash flow, break-even and best/base/worst scenarios. | A01 `engagement-lead`, A14 `site-selection-advisor`, A16 `cfo-financial-modeler`, A17 `funding-capital-advisor`, A25 `risk-continuity-advisor` | 5 |
| S09 | **Recipe Costing & Unit Economics** | `recipe-costing-unit-economics` | Cost each product per unit (ingredients, packaging, labor minutes) and compute margins. | A04 `concept-product-strategist`, A05 `head-baker`, A06 `pastry-menu-chef`, A10 `procurement-supply-chain`, A16 `cfo-financial-modeler` | 5 |
| S10 | **Site Evaluation & Lease Analysis** | `site-evaluation-lease-analysis` | Score sites on rent-to-sales, NNN charges, foot traffic, zoning, flood zone, parking and second-gen infrastructure. | A14 `site-selection-advisor`, A16 `cfo-financial-modeler`, A19 `regulatory-permitting`, A20 `business-attorney`, A25 `risk-continuity-advisor` | 5 |
| S11 | **Construction & Capex Budgeting** | `construction-capex-budgeting` | Estimate build-out scope, cost per sq ft, timelines and contingency for second-gen and raw spaces. | A08 `equipment-kitchen-designer`, A14 `site-selection-advisor`, A15 `buildout-project-manager`, A16 `cfo-financial-modeler` | 4 |
| S12 | **Florida Food Regulatory Navigation** | `florida-food-regulations` | Apply the cottage food law (§ 500.80), FDACS food permits and DBPR rules to the planned menu and format. | A07 `food-safety-qa`, A08 `equipment-kitchen-designer`, A15 `buildout-project-manager`, A19 `regulatory-permitting`, A20 `business-attorney` | 5 |
| S13 | **Local Permitting & Zoning** | `local-permitting-zoning` | Work through Miami-Dade and city processes: Certificate of Use, county and city BTRs, building, fire, signage and FOG/grease rules. | A08 `equipment-kitchen-designer`, A14 `site-selection-advisor`, A15 `buildout-project-manager`, A19 `regulatory-permitting` | 4 |
| S14 | **Florida Sales & Payroll Tax** | `florida-sales-payroll-tax` | Apply bakery sales-tax exemptions (eating facilities, hot items), the county surtax, and payroll and reemployment tax. | A12 `retail-cafe-experience`, A13 `retail-tech-ecommerce`, A16 `cfo-financial-modeler`, A18 `tax-accounting-advisor`, A21 `hr-employment-advisor` | 5 |
| S15 | **Contract, Lease & IP Review** | `contract-lease-ip-review` | Review and negotiate leases, supplier, wholesale and partner contracts, and protect trademarks. | A11 `wholesale-b2b-sales`, A14 `site-selection-advisor`, A17 `funding-capital-advisor`, A20 `business-attorney`, A22 `brand-creative-director` | 5 |
| S16 | **Sourdough Fermentation & Climate Adaptation** | `sourdough-fermentation-climate` | Manage starters, levain builds, bulk and cold retard in hot, humid conditions; troubleshoot dough and shelf life. | A05 `head-baker`, A06 `pastry-menu-chef`, A07 `food-safety-qa`, A08 `equipment-kitchen-designer`, A09 `bakery-operations-manager` | 5 |
| S17 | **Recipe Development & Scaling** | `recipe-development-scaling` | Develop formulas using baker's percentages and scale them from test batches to production volume consistently. | A04 `concept-product-strategist`, A05 `head-baker`, A06 `pastry-menu-chef`, A09 `bakery-operations-manager` | 4 |
| S18 | **Production Planning & Scheduling** | `production-planning-scheduling` | Turn orders and forecasts into mix, shape and bake schedules, oven loading plans and shift timing. | A05 `head-baker`, A06 `pastry-menu-chef`, A09 `bakery-operations-manager`, A11 `wholesale-b2b-sales`, A21 `hr-employment-advisor` | 5 |
| S19 | **Food Safety, Labeling & Allergen Control** | `food-safety-labeling-allergens` | Write HACCP-style controls, cleaning SOPs, temperature logs and compliant labels (including cottage food label wording). | A05 `head-baker`, A06 `pastry-menu-chef`, A07 `food-safety-qa`, A12 `retail-cafe-experience`, A19 `regulatory-permitting` | 5 |
| S20 | **Equipment Specification & Vendor Quoting** | `equipment-specification-quoting` | Specify capacity, power and ventilation needs; compare new and used options; collect and normalize quotes. | A05 `head-baker`, A08 `equipment-kitchen-designer`, A10 `procurement-supply-chain`, A15 `buildout-project-manager` | 4 |
| S21 | **Supplier Sourcing & Inventory Management** | `supplier-sourcing-inventory` | Qualify suppliers, set par levels, negotiate contracts and hedge flour/butter price swings. | A05 `head-baker`, A09 `bakery-operations-manager`, A10 `procurement-supply-chain`, A16 `cfo-financial-modeler` | 4 |
| S22 | **Labor Planning & Wage Benchmarking** | `labor-planning-wages` | Build staffing grids and labor-cost forecasts using current Miami wage data and the Florida minimum wage. | A09 `bakery-operations-manager`, A12 `retail-cafe-experience`, A16 `cfo-financial-modeler`, A21 `hr-employment-advisor` | 4 |
| S23 | **Florida Employment Law Compliance** | `florida-employment-law` | Apply FLSA overtime and tip-pool rules, workers' comp, E-Verify and reemployment tax requirements. | A18 `tax-accounting-advisor`, A20 `business-attorney`, A21 `hr-employment-advisor` | 3 |
| S24 | **Brand Positioning & Bilingual Messaging** | `brand-positioning-bilingual` | Write the positioning, brand story and copy in English and Spanish so the voice stays consistent. | A04 `concept-product-strategist`, A12 `retail-cafe-experience`, A22 `brand-creative-director`, A23 `social-media-strategist`, A24 `pr-community-partnerships` | 5 |
| S25 | **Social Media Content & Calendar Planning** | `social-media-content-calendar` | Plan, script and schedule Instagram/TikTok content, drops and launch campaigns; track engagement KPIs. | A22 `brand-creative-director`, A23 `social-media-strategist`, A24 `pr-community-partnerships` | 3 |
| S26 | **PR & Media Outreach** | `pr-media-outreach` | Pitch Miami food media (New Times, Time Out, Infatuation, Eater), prepare press kits and manage opening coverage. | A01 `engagement-lead`, A22 `brand-creative-director`, A24 `pr-community-partnerships` | 3 |
| S27 | **B2B Sales & Partnership Development** | `b2b-sales-partnerships` | Prospect, pitch and onboard wholesale accounts and co-marketing partners; manage the pipeline. | A11 `wholesale-b2b-sales`, A17 `funding-capital-advisor`, A24 `pr-community-partnerships` | 3 |
| S28 | **Subscription & Pre-order Program Design** | `subscription-preorder-design` | Design bread-share subscriptions, pre-order drops and pickup points that lock in demand and cut waste. | A04 `concept-product-strategist`, A11 `wholesale-b2b-sales`, A13 `retail-tech-ecommerce`, A16 `cfo-financial-modeler`, A23 `social-media-strategist` | 5 |
| S29 | **POS & E-commerce Systems Setup** | `pos-ecommerce-setup` | Choose and configure POS, online ordering, loyalty and the CRM, with taxable and exempt items set up correctly. | A09 `bakery-operations-manager`, A12 `retail-cafe-experience`, A13 `retail-tech-ecommerce`, A18 `tax-accounting-advisor` | 4 |
| S30 | **Customer Experience & Service Design** | `customer-experience-design` | Design the customer journey, counter flow, service standards and staff training for front of house. | A12 `retail-cafe-experience`, A13 `retail-tech-ecommerce`, A22 `brand-creative-director` | 3 |
| S31 | **Risk Assessment & Stress Testing** | `risk-assessment-stress-testing` | Build a risk register and score likelihood and impact; stress-test plans (sales −25%, rent +10%, flour +20%). | A01 `engagement-lead`, A16 `cfo-financial-modeler`, A17 `funding-capital-advisor`, A25 `risk-continuity-advisor` | 4 |
| S32 | **Insurance & Business Continuity Planning** | `insurance-business-continuity` | Specify coverage (property, windstorm, flood, business interruption); plan for hurricanes, power loss and starter backups. | A05 `head-baker`, A08 `equipment-kitchen-designer`, A09 `bakery-operations-manager`, A14 `site-selection-advisor`, A25 `risk-continuity-advisor` | 5 |
| S33 | **Funding & Capital Sourcing** | `funding-capital-sourcing` | Compare SBA 7(a)/504, equipment leasing, investor and pre-sale options; prepare lender-ready materials. | A01 `engagement-lead`, A16 `cfo-financial-modeler`, A17 `funding-capital-advisor`, A20 `business-attorney` | 4 |
| S34 | **Project Planning & Milestone Tracking** | `project-planning-milestones` | Build phased roadmaps (cottage → commissary → storefront), critical paths and owners. | A01 `engagement-lead`, A09 `bakery-operations-manager`, A15 `buildout-project-manager`, A19 `regulatory-permitting` | 4 |
| S35 | **Synthesis & Executive Briefing** | `executive-synthesis-briefing` | Condense expert findings into clear recommendations, trade-offs and decision memos for the consultant. | A01 `engagement-lead`, A03 `competitive-strategist`, A16 `cfo-financial-modeler`, A25 `risk-continuity-advisor`, A26 `orchestrator` | 5 |
| S36 | **Go/No-Go Decision Framework** | `go-no-go-framework` | Define stage-gate criteria (sell-through, repeat rate, wholesale LOIs, rent-to-sales, funding) and judge each phase against them. | A01 `engagement-lead`, A02 `market-customer-analyst`, A16 `cfo-financial-modeler`, A25 `risk-continuity-advisor` | 4 |
| S37 | **Expert Routing** | `expert-routing` | Map any question to the right experts, their order and how they collaborate. | A01 `engagement-lead`, A26 `orchestrator`, A27 `agent-architect` | 3 |
| S38 | **Agent & Skill Authoring** | `agent-and-skill-authoring` | Create or modify project subagents and skills in the official format; keep the roster, routing and CLAUDE.md in sync; validate. | A27 `agent-architect` | 1 |
| S39 | **Agent Quality Review** | `agent-quality-review` | Test, score and improve existing agents and skills against a rubric. | A27 `agent-architect` | 1 |

### Entry-point commands (not preloaded)

| Command | Runs agent | Purpose |
|---|---|---|
| `/ask-the-experts [question]` | `orchestrator` | Ask the whole team a question and get one combined answer |
| `/improve-team [request]` | `agent-architect` | Create, review or improve agents and skills |

## 3. Skills by agent (as wired in each agent's `skills:` frontmatter)

| ID | Agent | Preloaded skills |
|---|---|---|
| A01 | `engagement-lead` | `research-library-navigation`, `web-research-verification`, `financial-modeling`, `pr-media-outreach`, `risk-assessment-stress-testing`, `funding-capital-sourcing`, `project-planning-milestones`, `executive-synthesis-briefing`, `go-no-go-framework`, `expert-routing` |
| A02 | `market-customer-analyst` | `research-library-navigation`, `web-research-verification`, `miami-demographics-tourism`, `customer-research-surveys`, `competitor-benchmarking`, `seasonality-demand-forecasting`, `go-no-go-framework` |
| A03 | `competitive-strategist` | `research-library-navigation`, `web-research-verification`, `miami-demographics-tourism`, `competitor-benchmarking`, `pricing-strategy`, `executive-synthesis-briefing` |
| A04 | `concept-product-strategist` | `research-library-navigation`, `web-research-verification`, `miami-demographics-tourism`, `customer-research-surveys`, `competitor-benchmarking`, `pricing-strategy`, `recipe-costing-unit-economics`, `recipe-development-scaling`, `brand-positioning-bilingual`, `subscription-preorder-design` |
| A05 | `head-baker` | `research-library-navigation`, `web-research-verification`, `recipe-costing-unit-economics`, `sourdough-fermentation-climate`, `recipe-development-scaling`, `production-planning-scheduling`, `food-safety-labeling-allergens`, `equipment-specification-quoting`, `supplier-sourcing-inventory`, `insurance-business-continuity` |
| A06 | `pastry-menu-chef` | `research-library-navigation`, `web-research-verification`, `recipe-costing-unit-economics`, `sourdough-fermentation-climate`, `recipe-development-scaling`, `production-planning-scheduling`, `food-safety-labeling-allergens` |
| A07 | `food-safety-qa` | `research-library-navigation`, `web-research-verification`, `florida-food-regulations`, `sourdough-fermentation-climate`, `food-safety-labeling-allergens` |
| A08 | `equipment-kitchen-designer` | `research-library-navigation`, `web-research-verification`, `construction-capex-budgeting`, `florida-food-regulations`, `local-permitting-zoning`, `sourdough-fermentation-climate`, `equipment-specification-quoting`, `insurance-business-continuity` |
| A09 | `bakery-operations-manager` | `research-library-navigation`, `web-research-verification`, `seasonality-demand-forecasting`, `sourdough-fermentation-climate`, `recipe-development-scaling`, `production-planning-scheduling`, `supplier-sourcing-inventory`, `labor-planning-wages`, `pos-ecommerce-setup`, `insurance-business-continuity`, `project-planning-milestones` |
| A10 | `procurement-supply-chain` | `research-library-navigation`, `web-research-verification`, `recipe-costing-unit-economics`, `equipment-specification-quoting`, `supplier-sourcing-inventory` |
| A11 | `wholesale-b2b-sales` | `research-library-navigation`, `web-research-verification`, `competitor-benchmarking`, `pricing-strategy`, `seasonality-demand-forecasting`, `contract-lease-ip-review`, `production-planning-scheduling`, `b2b-sales-partnerships`, `subscription-preorder-design` |
| A12 | `retail-cafe-experience` | `research-library-navigation`, `web-research-verification`, `customer-research-surveys`, `pricing-strategy`, `florida-sales-payroll-tax`, `food-safety-labeling-allergens`, `labor-planning-wages`, `brand-positioning-bilingual`, `pos-ecommerce-setup`, `customer-experience-design` |
| A13 | `retail-tech-ecommerce` | `research-library-navigation`, `web-research-verification`, `florida-sales-payroll-tax`, `subscription-preorder-design`, `pos-ecommerce-setup`, `customer-experience-design` |
| A14 | `site-selection-advisor` | `research-library-navigation`, `web-research-verification`, `miami-demographics-tourism`, `financial-modeling`, `site-evaluation-lease-analysis`, `construction-capex-budgeting`, `local-permitting-zoning`, `contract-lease-ip-review`, `insurance-business-continuity` |
| A15 | `buildout-project-manager` | `research-library-navigation`, `web-research-verification`, `construction-capex-budgeting`, `florida-food-regulations`, `local-permitting-zoning`, `equipment-specification-quoting`, `project-planning-milestones` |
| A16 | `cfo-financial-modeler` | `research-library-navigation`, `web-research-verification`, `competitor-benchmarking`, `pricing-strategy`, `seasonality-demand-forecasting`, `financial-modeling`, `recipe-costing-unit-economics`, `site-evaluation-lease-analysis`, `construction-capex-budgeting`, `florida-sales-payroll-tax`, `supplier-sourcing-inventory`, `labor-planning-wages`, `subscription-preorder-design`, `risk-assessment-stress-testing`, `funding-capital-sourcing`, `executive-synthesis-briefing`, `go-no-go-framework` |
| A17 | `funding-capital-advisor` | `research-library-navigation`, `web-research-verification`, `financial-modeling`, `contract-lease-ip-review`, `b2b-sales-partnerships`, `risk-assessment-stress-testing`, `funding-capital-sourcing` |
| A18 | `tax-accounting-advisor` | `research-library-navigation`, `web-research-verification`, `florida-sales-payroll-tax`, `florida-employment-law`, `pos-ecommerce-setup` |
| A19 | `regulatory-permitting` | `research-library-navigation`, `web-research-verification`, `site-evaluation-lease-analysis`, `florida-food-regulations`, `local-permitting-zoning`, `food-safety-labeling-allergens`, `project-planning-milestones` |
| A20 | `business-attorney` | `research-library-navigation`, `web-research-verification`, `site-evaluation-lease-analysis`, `florida-food-regulations`, `contract-lease-ip-review`, `florida-employment-law`, `funding-capital-sourcing` |
| A21 | `hr-employment-advisor` | `research-library-navigation`, `web-research-verification`, `florida-sales-payroll-tax`, `production-planning-scheduling`, `labor-planning-wages`, `florida-employment-law` |
| A22 | `brand-creative-director` | `research-library-navigation`, `web-research-verification`, `miami-demographics-tourism`, `customer-research-surveys`, `contract-lease-ip-review`, `brand-positioning-bilingual`, `social-media-content-calendar`, `pr-media-outreach`, `customer-experience-design` |
| A23 | `social-media-strategist` | `research-library-navigation`, `web-research-verification`, `customer-research-surveys`, `seasonality-demand-forecasting`, `brand-positioning-bilingual`, `social-media-content-calendar`, `subscription-preorder-design` |
| A24 | `pr-community-partnerships` | `research-library-navigation`, `web-research-verification`, `brand-positioning-bilingual`, `social-media-content-calendar`, `pr-media-outreach`, `b2b-sales-partnerships` |
| A25 | `risk-continuity-advisor` | `research-library-navigation`, `web-research-verification`, `financial-modeling`, `site-evaluation-lease-analysis`, `risk-assessment-stress-testing`, `insurance-business-continuity`, `executive-synthesis-briefing`, `go-no-go-framework` |
| A26 | `orchestrator` | `research-library-navigation`, `web-research-verification`, `executive-synthesis-briefing`, `expert-routing` |
| A27 | `agent-architect` | `research-library-navigation`, `web-research-verification`, `expert-routing`, `agent-and-skill-authoring`, `agent-quality-review` |

## 4. Most-shared skills

- **S03 `miami-demographics-tourism`**: 5 agents
- **S04 `customer-research-surveys`**: 5 agents
- **S05 `competitor-benchmarking`**: 5 agents
- **S06 `pricing-strategy`**: 5 agents
- **S07 `seasonality-demand-forecasting`**: 5 agents
- **S08 `financial-modeling`**: 5 agents
- **S09 `recipe-costing-unit-economics`**: 5 agents
- **S10 `site-evaluation-lease-analysis`**: 5 agents

## 5. Notes

- **Orchestration:** `orchestrator` routes questions (using `expert-routing`), briefs experts with self-contained tasks, cross-checks conflicts and synthesizes one answer. `engagement-lead` is the strategic partner for the overall plan and go/no-go calls.
- **Shared conventions:** Every agent cites sources and keeps the `[Sourced]` / `[Mixed]` / `[Estimate]` tags, and answers in the Expert Report format in `CLAUDE.md`.
- **Not legal or tax advice:** `tax-accounting-advisor`, `regulatory-permitting`, `business-attorney` and `hr-employment-advisor` flag items for a licensed Florida attorney or CPA.
- **Brains, names & personalities:** each agent's model (opus / sonnet / haiku) and persona are in [agent-brains.md](agent-brains.md).
- **Knowledge folders:** each agent reads `knowledge/<agent-name>/` and `knowledge/shared/` before every answer. See [`knowledge/README.md`](../knowledge/README.md).
- **Maintenance:** `agent-architect` keeps this file, `expert-routing` and `CLAUDE.md` in sync, and runs `.claude/skills/agent-and-skill-authoring/scripts/validate_team.py`.
