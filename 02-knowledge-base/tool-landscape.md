# Finance AI Tool Landscape

A category-level map of the tools a finance AI CoE evaluates. Vendors move quickly: capabilities, names and packaging change several times a year. Treat this as a starting framework, and verify current capabilities, pricing and security posture directly with each vendor before deciding. Products named are examples, not endorsements or an exhaustive list.

## 1. How to think about the landscape

Finance AI tooling falls into five layers. The CoE's decisions differ by layer.

| Layer | What it is | CoE stance |
| --- | --- | --- |
| **1. Embedded AI in systems of record** | AI features inside the ERP, close, planning and spend tools you already own | Evaluate first; usually the lowest integration cost and the strongest audit trail |
| **2. Specialist finance AI products** | Purpose-built tools for close, reconciliation, accounting automation, AP or FP&A | Evaluate for high-volume, well-defined processes; run vendor due diligence |
| **3. Enterprise LLM platform and agents** | The approved general model and agent environment | The default for custom work, drafting, analysis and building agents |
| **4. Data and AI platform** | Cloud data warehouse or lakehouse with AI functions and governance | The foundation for governed data, evaluation and monitoring |
| **5. Productivity and automation** | Copilots, workflow automation, RPA and document tools | Fast Tier 3 wins; watch for shadow AI and shadow integrations |

## 2. Layer 1: Embedded AI in systems of record

Look at what your current vendors have shipped before buying anything new.

| System type | Examples to check | Typical AI capabilities | Watch for |
| --- | --- | --- | --- |
| ERP / GL | NetSuite, Oracle Fusion, SAP, Workday Financials | Bank matching, anomaly detection, coding suggestions, narrative generation, natural-language queries, agents for payables and close | Licensing add-ons; what is logged; whether outputs are editable and reviewable |
| Close and reconciliation | BlackLine, FloQast, Numeric and similar | Reconciliation preparation, matching, flux commentary, task risk scoring | Integration depth; evidence capture; how automation is described in control documentation |
| Planning (EPM / FP&A) | Workday Adaptive Planning, Anaplan, Pigment, Oracle EPM | Forecasting assistance, variance explanations, model-building help, agent and MCP access | Whether models can be built or changed by AI and how changes are governed |
| Spend and AP | Coupa, Ramp, Bill, Tipalti and similar | Invoice capture, coding, policy checks, fraud signals | Approval control design; vendor master change controls |

**Rule of thumb:** start with embedded features for high-volume, rules-based steps. They sit inside the system the auditors already test.

## 3. Layer 2: Specialist finance AI

Use when an embedded feature does not exist or is clearly weaker. Typical areas:

- Accruals, prepaids and journal entry preparation or review.
- Revenue and contract analysis (extracting terms, flagging non-standard clauses).
- Intercompany matching and netting.
- Lease and contract abstraction.
- Tax provision and indirect-tax automation.
- Treasury and cash forecasting.

**Due diligence points:** SOC 2 or equivalent report, data handling and retention, whether your data trains their models, sub-processors, audit logs, model and version transparency, exit and data-return terms. Use the [vendor due diligence checklist](https://github.com/kamilkolacek/ai-finance-transformation/blob/main/03-controls/vendor-ai-due-diligence.md).

## 4. Layer 3: Enterprise LLM platform and agents

This is where most custom finance work happens: drafting commentary, analyzing files, building agents that follow a runbook.

| Capability | Why finance cares |
| --- | --- |
| **Approved model access with enterprise data terms** | No training on your data; retention controls; admin visibility |
| **Tool and data connectors (for example MCP)** | Agents can read from ERP, planning and warehouse tools through governed connections |
| **Skills and reusable instructions** | Encode a runbook once; every analyst gets the same behavior |
| **Code execution** | Calculations and reconciliations run as code, so totals are exact |
| **File and document handling** | Work with spreadsheets, PDFs, contracts and statements |
| **Admin, audit and permissions** | Who used what, with which data; role-based access |

Choose one primary platform for Finance and one fallback. Avoid fragmentation: every additional platform multiplies controls work.

## 5. Layer 4: Data and AI platform

Cloud data platforms (for example Snowflake, Databricks, BigQuery) provide governed data, AI functions that run next to the data, and a place to store evaluation sets and logs.

**Why finance cares**

- Data stays in a governed environment rather than being copied into many tools.
- Row- and column-level security and lineage support audit questions.
- SQL-callable AI functions are easier to document and control than ad hoc scripts.
- Evaluation results and run logs can live in the same governed store.

**Decide early:** which tables are certified for AI use, who maintains them and how a change to a certified table triggers re-evaluation.

## 6. Layer 5: Productivity and automation

| Tool type | Use | Cautions |
| --- | --- | --- |
| Office copilots and chat assistants | Drafting, summarizing, spreadsheet help | Tier 3 only unless a use case is formally approved; check what data they can see |
| Workflow and integration tools | Routing, notifications, light automation | Each integration is a control point; keep an inventory |
| RPA | Screen-level automation of legacy tasks | Brittle; consider replacing with an API-based pattern |
| Document processing and OCR | Invoice and statement capture | Evaluate on your actual documents and formats |

## 7. Selection criteria

Score every candidate against the same criteria. The detailed scoring sheet is in [Tool and model approval criteria](../03-standards/tool-and-model-approval-criteria.md).

| Criterion | Questions to ask |
| --- | --- |
| **Fit** | Does it do the specific job better than what we have? |
| **Control and auditability** | Can we trace inputs, outputs, versions and reviewer decisions? |
| **Security and data** | Where does data go? Is it used for training? What is retained? |
| **Integration** | Does it connect cleanly to our ERP, planning and data stack? |
| **Quality** | How does it perform on our own evaluation set? |
| **Total cost** | Licenses, usage, integration, support and change effort |
| **Vendor viability and roadmap** | Financial stability, release cadence, customer references |
| **Exit** | Can we leave and take our data and configurations? |

## 8. Review cadence

The CoE reviews this landscape quarterly. Each review:

1. Scans vendor release notes for the systems already in the stack.
2. Re-scores any tool in evaluation against the criteria.
3. Updates the approved tool list and retires tools with low usage or open risk issues.
4. Records changes in the [tool approval register](../03-standards/tool-and-model-approval-criteria.md#6-approval-register).

## 9. Common mistakes

- Buying a specialist product before checking what the ERP already offers.
- Treating a vendor demo as evidence. Always evaluate on your own data.
- Letting each team choose a different platform, which fragments controls and cost.
- Ignoring embedded AI features that were switched on by a vendor release. The inventory should capture them.
- Evaluating only accuracy and forgetting auditability, access control and exit.
