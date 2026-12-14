# Glossary

Plain-language definitions of terms used across the CoE. Entries are grouped by theme and alphabetical within each group.

## Finance and controls

| Term | Meaning |
| --- | --- |
| **Accrual** | An expense or revenue recorded in the period it occurred, before cash moves. |
| **CAO** | Chief Accounting Officer. Owns financial reporting, accounting policy and internal control over financial reporting. |
| **COSO** | Committee of Sponsoring Organizations of the Treadway Commission. Publisher of the internal control framework most US companies use for SOX. |
| **Control (internal control)** | A step that prevents or detects an error or fraud in financial reporting, such as an approval, a reconciliation or an access restriction. |
| **Control deficiency** | A weakness in how a control is designed or how it operates. Ranked as deficiency, significant deficiency or material weakness. |
| **Flux analysis** | Comparing balances or results between periods and explaining the changes. Also called variance analysis. |
| **GL (general ledger)** | The master record of a company's accounts. |
| **ICFR** | Internal Control over Financial Reporting. The system of controls that supports accurate financial statements. |
| **Intercompany** | Transactions between legal entities of the same group that must be matched and eliminated on consolidation. |
| **Journal entry (JE)** | A record of a financial transaction in the GL with equal debits and credits. |
| **Key control** | A control the company relies on to prevent or detect a material misstatement. Key controls are tested for SOX. |
| **Material weakness** | A deficiency, or combination, such that there is a reasonable possibility that a material misstatement will not be prevented or detected on time. Must be disclosed publicly. |
| **Reconciliation (rec)** | Comparing two sources of the same balance (for example the GL and a bank statement) and explaining differences. |
| **SOX** | Sarbanes-Oxley Act of 2002. Section 404 requires management to assess ICFR and the auditor to opine on it for public companies. |
| **Subledger** | Detailed records that support a GL account, such as accounts payable or fixed assets. |
| **Segregation of duties** | Splitting steps of a process across people so no one person can both create and conceal an error. |

## AI and technology

| Term | Meaning |
| --- | --- |
| **Agent** | An AI system that plans and takes a sequence of actions using tools, not just answering a question. |
| **Agentic workflow** | A process where an agent (or several) carries out steps with defined tools and checkpoints. |
| **Context window** | The amount of text a model can consider at once. |
| **Drift** | A change in model behavior or input data over time that reduces quality. |
| **Embedding** | A numeric representation of text used to find similar content. |
| **Evaluation set (eval set)** | A curated set of inputs with known good answers used to measure an AI system's quality. |
| **Fine-tuning** | Further training of a model on specific data. Rarely needed in finance use cases that can be solved with good prompts and retrieval. |
| **Foundation model / LLM** | A large language model trained on broad data, used as the engine for many applications. |
| **Grounding** | Tying a model's answer to specific source data so claims can be traced. |
| **Guardrail** | A rule or check that limits what a model or agent can do or say. |
| **Hallucination** | A model output that sounds plausible but is false or unsupported. |
| **Human in the lead** | A design principle where a named person owns decisions and AI supports them. Stronger than "human in the loop". |
| **MCP (Model Context Protocol)** | An open standard for connecting models to tools and data sources. |
| **Prompt** | The instruction and context given to a model. |
| **Prompt injection** | An attack where instructions hidden in data (an email, a document, a web page) try to change a model's behavior. |
| **RAG (retrieval-augmented generation)** | Fetching relevant documents and giving them to the model so answers are grounded in them. |
| **Skill** | A packaged set of instructions, and sometimes scripts, that an agent loads for a specific type of task. |
| **System prompt** | Standing instructions that shape a model's behavior across a session. |
| **Temperature** | A setting that controls randomness in model output. Lower values give more consistent results. |
| **Token** | A unit of text a model processes. Cost and context limits are measured in tokens. |
| **Tool use / function calling** | A model's ability to call external functions, such as querying a system or reading a file. |

## Program and governance

| Term | Meaning |
| --- | --- |
| **AI Finance Council** | Biweekly body that triages intake, assigns tiers and reviews the portfolio. |
| **AI inventory** | The register of every AI use case and embedded AI feature in Finance, with owner, tier and status. |
| **Champion** | A finance team member who advocates for and supports AI adoption locally. |
| **CoE** | Center of Excellence. The standing team that owns standards, assets and governance for AI in Finance. |
| **Gate** | A formal decision point where evidence is reviewed before a use case moves to the next stage. |
| **Intake** | The front door for proposing a use case. |
| **Playbook** | The method for taking any use case from idea to production. |
| **Runbook** | The operating manual for one live use case: schedule, steps, exceptions, fallback and contacts. |
| **Shadow run** | Running an AI process in parallel with the manual one and comparing results before anyone relies on it. |
| **Steering Committee** | The executive group that decides funding, gates and risk appetite. |
| **Tier 1 / 2 / 3** | Risk tiers. Tier 1 feeds financial statements or a key control; Tier 2 informs management; Tier 3 is productivity. |
| **Use case** | One defined task or process where AI is applied, with an owner, success measures and risk tier. |
| **Use-case pod** | The small working team that delivers one use case. |

## Metrics

| Term | Meaning |
| --- | --- |
| **Accuracy / match rate** | Share of AI outputs that agree with the verified answer. |
| **Baseline** | The measured starting point (hours, cycle time, error rate) used to prove value. |
| **Exception rate** | Share of items the AI cannot resolve and routes to a person. |
| **False positive / negative** | Flagging something that is fine, or missing something that is wrong. |
| **Precision and recall** | Precision: of the items flagged, how many were right. Recall: of the items that should have been flagged, how many were found. |
| **Reviewer override rate** | Share of AI outputs a reviewer changes or rejects. High rates signal a quality problem or a poorly designed review. |
