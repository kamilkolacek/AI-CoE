# Finance Process Primers

One-page primers on the finance processes AI touches most. Each gives the process in plain language, where AI helps, the main control points and the traps. For the full step-by-step plan for each workflow, see the [AI workflow automation plan](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/01-strategy/ai-workflow-automation-plan.md) in the transformation repo.

## 1. Order-to-cash (O2C)

**What it is:** from a customer order to cash collected: quote, contract, billing, invoicing, collections, cash application.

**Where AI helps:** extracting contract terms, flagging billing mismatches, prioritizing collections, matching payments to invoices, drafting dunning messages.

**Control points:** contract-to-billing accuracy, credit approval, invoice completeness, cash application accuracy, bad-debt estimate.

**Traps:** customer-specific terms that rarely follow the template; partial payments; payments with missing references.

## 2. Procure-to-pay (P2P)

**What it is:** from need to payment: requisition, purchase order, goods or service receipt, invoice, three-way match, payment.

**Where AI helps:** coding invoices, matching invoices to POs and receipts, detecting duplicates and anomalies, drafting vendor queries, flagging policy exceptions.

**Control points:** PO approval, three-way match, vendor master changes, segregation of duties between creating a vendor and paying it, payment release.

**Traps:** vendor master fraud; invoices designed to inject instructions into an AI reader; urgent bank detail change requests.

## 3. Revenue accounting

**What it is:** recognizing revenue in line with contracts and accounting standards (for software companies, typically allocating consideration across performance obligations and recognizing over time or at a point in time).

**Where AI helps:** extracting key terms from contracts, flagging non-standard clauses for accountants, reconciling billing to the revenue subledger, drafting disclosure support.

**Control points:** contract review, standalone selling price support, revenue schedule accuracy, cut-off.

**Traps:** policy conclusions belong to accounting; AI should support the analysis and never conclude on treatment.

## 4. Record-to-report (R2R) and the close

**What it is:** the monthly, quarterly and annual process that turns transactions into financial statements: accruals, reconciliations, adjustments, consolidation, review, reporting.

**Where AI helps:** close task management and risk flagging, accrual suggestions, recurring entry preparation, reconciliation prep, flux commentary, reviewing manual journal entries, consolidating and tying out statements.

**Control points:** manual journal entry approval, account reconciliation review, consolidation and eliminations, financial statement review, disclosure controls.

**Traps:** a late-breaking adjustment after AI-prepared reports are produced; AI-drafted commentary stating causes that no one verified.

## 5. Account reconciliation

**What it is:** comparing a GL balance to an independent source (bank statement, subledger, third-party report) and explaining the difference.

**Where AI helps:** matching transactions, proposing reasons for unmatched items, aging reconciling items, drafting rec summaries, flagging stale items.

**Control points:** timely completion, independent preparer and reviewer, support for every reconciling item, resolution of aged items.

**Traps:** forcing a match to hit zero; reviewers approving without opening the detail.

## 6. Journal entries and accruals

**What it is:** recording adjustments and estimates that do not come from a transaction system, such as accruals, prepaids, depreciation and reclassifications.

**Where AI helps:** preparing recurring entries from templates, proposing accruals from open POs and contracts, reviewing manual entries for unusual patterns (round amounts, weekends, unusual accounts, preparers).

**Control points:** preparer and approver separation, support attached, thresholds for additional review, restricted accounts.

**Traps:** estimates and judgments remain human-led; AI-proposed entries must be reviewed like any other.

## 7. Intercompany and consolidation

**What it is:** matching transactions between legal entities, eliminating them on consolidation, translating currencies and producing group financial statements.

**Where AI helps:** matching and netting, explaining differences, flagging unmapped accounts, tying out the consolidation, drafting the cash flow statement support.

**Control points:** entity mappings, elimination completeness, FX rates, tie-out of statements.

**Traps:** a new account or entity not mapped; period-end rate application.

## 8. Fixed assets and leases

**What it is:** recording, depreciating and disposing of assets; accounting for leases under current standards.

**Where AI helps:** extracting lease terms, classifying capitalizable spend, flagging unusual additions or disposals.

**Control points:** capitalization approval, depreciation calculation, lease data completeness, impairment review.

**Traps:** misread lease clauses; capitalization policy judgment.

## 9. Treasury and cash forecasting

**What it is:** managing cash, liquidity and bank relationships; forecasting short-term cash.

**Where AI helps:** forecasting receipts and disbursements from patterns, flagging variance to forecast, drafting liquidity summaries.

**Control points:** bank access and dual approval, forecast data sources, payment release.

**Traps:** forecast quality depends on collections and payables data being clean and current.

## 10. Tax

**What it is:** income tax provision, indirect taxes, compliance filings and tax planning.

**Where AI helps:** extracting data for provisions, classifying transactions for indirect tax, researching rules and drafting memos for review.

**Control points:** provision review, rate and rule changes, filing deadlines.

**Traps:** tax positions are judgments; AI research must be verified against primary sources.

## 11. FP&A: planning, forecasting and reporting

**What it is:** budgets, forecasts, scenario planning, business partnering and management reporting.

**Where AI helps:** variance commentary, driver-based forecast suggestions, scenario generation, report drafting, natural-language access to planning data.

**Control points:** data lineage from actuals to planning models, model change control, review of commentary before distribution.

**Traps:** confident narratives that explain noise; assumptions that quietly differ between models.

## 12. How to use the primers

When a team proposes a use case:

1. Find the process above and read its control points.
2. Ask which control points the use case touches. That drives the tier.
3. Check the traps. Each should be addressed in the use case design and its evaluation set.
4. Use the matching runbook template for the operating manual.
