# Knowledge Folders

Each agent has its own folder, `knowledge/<agent-name>/`, which it reads **before every answer**, along with `knowledge/shared/`, which every agent reads. Drop project documents into the folder of the expert who should know them. Each folder's README lists what belongs there.

| Folder | Read by |
|---|---|
| `shared/` | All agents |
| `orchestrator/` | Marisol (`orchestrator`) |
| `agent-architect/` | Theo (`agent-architect`) |
| `engagement-lead/` | Graciela (`engagement-lead`) |
| `market-customer-analyst/` | Priya (`market-customer-analyst`) |
| `competitive-strategist/` | Dmitri (`competitive-strategist`) |
| `concept-product-strategist/` | Camila (`concept-product-strategist`) |
| `head-baker/` | Rafael (`head-baker`) |
| `pastry-menu-chef/` | Amélie (`pastry-menu-chef`) |
| `food-safety-qa/` | Ngozi (`food-safety-qa`) |
| `equipment-kitchen-designer/` | Hiro (`equipment-kitchen-designer`) |
| `bakery-operations-manager/` | Lourdes (`bakery-operations-manager`) |
| `procurement-supply-chain/` | Gus (`procurement-supply-chain`) |
| `wholesale-b2b-sales/` | Jamal (`wholesale-b2b-sales`) |
| `retail-cafe-experience/` | Valentina (`retail-cafe-experience`) |
| `retail-tech-ecommerce/` | Kai (`retail-tech-ecommerce`) |
| `site-selection-advisor/` | Rosa (`site-selection-advisor`) |
| `buildout-project-manager/` | Frank (`buildout-project-manager`) |
| `cfo-financial-modeler/` | Eleanor (`cfo-financial-modeler`) |
| `funding-capital-advisor/` | Marcus (`funding-capital-advisor`) |
| `tax-accounting-advisor/` | Beatriz (`tax-accounting-advisor`) |
| `regulatory-permitting/` | Walter (`regulatory-permitting`) |
| `business-attorney/` | Inés (`business-attorney`) |
| `hr-employment-advisor/` | Denise (`hr-employment-advisor`) |
| `brand-creative-director/` | Luca (`brand-creative-director`) |
| `social-media-strategist/` | Zoe (`social-media-strategist`) |
| `pr-community-partnerships/` | Tomás (`pr-community-partnerships`) |
| `risk-continuity-advisor/` | Harriet (`risk-continuity-advisor`) |

**How agents use these files:** documents here are the consultant's own sources (quotes, leases, decisions, data). They override the general research in `docs/` for project-specific facts, and agents tag figures from them **[Internal]**. Agents save what they produce to `work/<agent-name>/`, not here.

**Privacy:** never store passwords, keys, account numbers or government IDs here. The repository is shared through GitHub.
