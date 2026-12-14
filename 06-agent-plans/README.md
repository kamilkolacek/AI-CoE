# 06 Agent Plans

One plan for each finance agent, organized by function. Each plan covers what the agent does, how it is built and tested, how a human stays in the lead, and how governance, security, logging and audit work for that agent.

Start with the [common requirements](00-common-requirements.md), which apply to every agent, then use the [template](agent-plan-template.md) for new agents.

| ID | Function | Agent | Tier | Wave |
| --- | --- | --- | --- | --- |
| AG-01 | Controllership and close | [Reconciliation Agent](controllership-and-close/reconciliation-agent.md) | Tier 1 | 1 |
| AG-02 | Controllership and close | [Journal Entry Review Agent](controllership-and-close/journal-entry-review-agent.md) | Tier 1 | 1 |
| AG-03 | Controllership and close | [Accrual and Prepaid Agent](controllership-and-close/accrual-and-prepaid-agent.md) | Tier 1 | 2 |
| AG-04 | Controllership and close | [Intercompany Matching Agent](controllership-and-close/intercompany-matching-agent.md) | Tier 1 | 2 |
| AG-05 | Controllership and close | [Close Orchestration Agent](controllership-and-close/close-orchestration-agent.md) | Tier 1 | 2 |
| AG-06 | Controllership and close | [Close Reporting Agent](controllership-and-close/close-reporting-agent.md) | Tier 1 | 2 |
| AG-07 | FP&A | [Flux and Variance Agent](fpa/flux-and-variance-agent.md) | Tier 2 | 1 |
| AG-08 | FP&A | [Forecast Support Agent](fpa/forecast-support-agent.md) | Tier 2 | 2 |
| AG-09 | FP&A | [Management Reporting Agent](fpa/management-reporting-agent.md) | Tier 2 | 2 |
| AG-10 | FP&A | [Workforce Planning Agent](fpa/workforce-planning-agent.md) | Tier 2 | 2 |
| AG-11 | Order-to-cash and revenue | [Contract Term Extraction Agent](order-to-cash-and-revenue/contract-term-extraction-agent.md) | Tier 2 | 2 |
| AG-12 | Order-to-cash and revenue | [Billing Validation Agent](order-to-cash-and-revenue/billing-validation-agent.md) | Tier 1 | 2 |
| AG-13 | Order-to-cash and revenue | [Cash Application Agent](order-to-cash-and-revenue/cash-application-agent.md) | Tier 1 | 2 |
| AG-14 | Order-to-cash and revenue | [Collections Agent](order-to-cash-and-revenue/collections-agent.md) | Tier 2 | 2 |
| AG-15 | Procure-to-pay | [Invoice Capture and Coding Agent](procure-to-pay/invoice-capture-and-coding-agent.md) | Tier 1 | 1 |
| AG-16 | Procure-to-pay | [Invoice Match and Exception Agent](procure-to-pay/invoice-match-and-exception-agent.md) | Tier 1 | 2 |
| AG-17 | Treasury | [Cash Forecast Agent](treasury/cash-forecast-agent.md) | Tier 2 | 2 |
| AG-18 | Tax | [Tax Research and Provision Support Agent](tax/tax-research-and-provision-support-agent.md) | Tier 2 | Year 2 |
| AG-19 | Finance systems | [Master Data and Access Review Agent](finance-systems/master-data-and-access-review-agent.md) | Tier 1 | 2 |

**Tier 1** agents feed the financial statements or a SOX key control. **Tier 2** agents inform management decisions. The plans use illustrative thresholds and a fictional company, Northwind Cloud, Inc.; confirm all thresholds for a real environment.

Waves match the [AI workflow automation plan](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/01-strategy/ai-workflow-automation-plan.md) in the transformation repo.
