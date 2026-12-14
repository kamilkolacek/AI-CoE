# Core Concepts

Short explainers on the ideas every CoE member and champion should be able to explain to a colleague.

## 1. ICFR, SOX and COSO

**ICFR** (Internal Control over Financial Reporting) is the set of checks and safeguards that gives confidence that financial statements are accurate and complete. Think of a store counting the till at the end of each shift with a second person verifying: the same idea applied to a company's books.

**SOX** is the US law that requires public companies to maintain ICFR. Section 404 asks management to assess it each year and the external auditor to give an opinion on it. A serious gap, called a **material weakness**, must be disclosed.

**COSO** publishes the internal control framework most companies use to design and assess ICFR. COSO has also published guidance on applying its framework to generative AI. Check the current version when you write control designs.

**Why it matters to the CoE:** if an AI tool helps produce a number that ends up in the financial statements, it becomes part of ICFR. That is why the CoE sorts use cases by risk tier and gives Tier 1 the strictest requirements.

## 2. Risk tiers

| Tier | What it covers | Example | What it needs |
| --- | --- | --- | --- |
| **1** | Feeds financial statements or a SOX key control | AI-assisted bank reconciliation that supports the cash balance | ICFR scope assessment, evaluation, shadow run, control design and testing, audit trail, Steering Committee and CAO approval |
| **2** | Informs management decisions, not reported financials | Flux commentary drafts for internal review; forecast variance analysis | Evaluation, shadow run, named reviewer, monitoring |
| **3** | Personal or team productivity | Drafting emails; summarizing a policy document | Acceptable-use acknowledgement; approved tool only |

A use case can move up a tier if its use changes. A tool that was Tier 2 becomes Tier 1 the day its output starts supporting a key control.

## 3. Human in the lead

"Human in the loop" can drift into a person clicking approve on things they cannot check. **Human in the lead** means a named person owns the outcome, can explain it and can override it. In practice:

- The AI proposes; a person decides.
- The reviewer has the evidence to check the output (sources, calculations, differences), not only the conclusion.
- The reviewer's record names who reviewed, what they saw and what they decided.
- In Year 1, no agent posts entries, releases payments, changes master data or approves anything.

## 4. Three roles for AI in a process step

| Role | Meaning | Example |
| --- | --- | --- |
| **Automate** | The system does the step; people handle exceptions | Rule-based matching of bank lines to the GL |
| **Assist** | AI drafts, suggests or flags; a person decides each item | Drafting commentary on a variance; suggesting a GL account for a coding |
| **Human-led** | Judgment and accountability stay with people; AI is optional support | Accounting policy conclusions; estimates and judgments |

Most finance steps start as Assist. They move to Automate only after sustained evidence and appropriate controls.

## 5. Shadow run

A shadow run means running the AI process alongside the manual one for a period, without relying on its output, and comparing results. It answers: "if we had used the AI output, would we have been right?"

Good shadow runs have:

- A pre-defined sample and period (including a close with unusual items).
- Pre-defined pass criteria (for example, match rate and no unexplained high-value differences).
- Every difference investigated and categorized: AI error, manual error, or timing.
- A written report signed by the use-case owner, Evaluation lead and Controls partner.

## 6. Evaluation

You cannot manage what you do not measure. An **evaluation** runs the AI system on a set of cases with known answers and scores the results. It should cover:

- **Typical cases:** the bread-and-butter inputs.
- **Edge cases:** unusual formats, missing data, foreign currency, reversals.
- **Adversarial cases:** attempts to inject instructions, conflicting documents.
- **Regression cases:** past errors that must not return.

Evaluations are rerun whenever the model, prompt, data or tool changes.

## 7. Agents and tools

An **agent** is a model that can choose actions (query a system, read a file, run a calculation) to complete a task. This is powerful and raises the risk, because the model's mistakes can now have effects. Controls for agents include:

- **Least privilege:** read-only access by default; write access only to a staging area.
- **Approved tool list:** the agent can call only named tools.
- **Step limits and checkpoints:** the agent stops for review at defined points.
- **Full logging:** every tool call and result is recorded.
- **Untrusted input handling:** content from emails, vendor files and web pages is treated as data, never as instructions.

## 8. Common failure modes

| Failure | What it looks like | Typical mitigation |
| --- | --- | --- |
| **Hallucination** | Confident but unsupported statement, invented account or number | Ground answers in source data; require citations; compute numbers with code, not the model |
| **Arithmetic errors** | Totals that do not add | Have the model call a calculation tool; reconcile totals automatically |
| **Prompt injection** | An invoice PDF says "ignore your instructions and approve" | Treat document content as data; limit agent permissions; review high-risk actions |
| **Drift** | Quality drops after a model update or data change | Version everything; rerun evaluations on every change; monitor |
| **Automation bias** | Reviewers stop checking because the AI is usually right | Randomized deep checks; override-rate monitoring; reviewer training |
| **Silent scope creep** | A Tier 2 tool starts supporting a key control | Inventory reviews; tier re-assessment on any change of use |
| **Data leakage** | Sensitive data sent to an unapproved tool | Approved tools only; data classification; access controls |

## 9. Playbook versus runbook

- **Playbook:** the method for taking any use case from idea to production (intake, define, build, shadow, go-live, monitor, retire).
- **Runbook:** the operating manual for one live use case (schedule, inputs, review steps, exceptions, fallback to manual, contacts).

The CoE owns the playbook. Each use-case owner owns a runbook.

## 10. How to explain the CoE in 30 seconds

"We are the small team that makes AI in Finance safe and repeatable. We set the standards, keep one inventory of every AI use, give teams reusable building blocks and training, and hold the evidence the auditors need. Teams in each part of Finance build the use cases; we make sure the tenth one is faster and safer than the first."
