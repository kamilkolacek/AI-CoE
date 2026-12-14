# Agent Plan Template

Copy this template for each new agent. Replace the text in brackets. Keep each section specific to the agent; do not repeat the [common requirements](00-common-requirements.md), but state where the plan goes beyond them.

## Header

| Field | Detail |
| --- | --- |
| Agent ID and name | [AG-XX, name] |
| Finance function | [function] |
| Risk tier | [1, 2 or 3, with the trigger to re-tier if one applies] |
| Design pattern | [pattern from the agent design patterns standard] |
| Use-case owner | [role] |
| Reviewer | [role] |
| Wave | [1, 2 or Year 2] |
| Systems | [systems read and written] |

## 1. Purpose and scope

- Purpose in two or three sentences.
- What the agent does, step by step.
- What the agent does not do.
- Inputs and outputs.

## 2. Build

- Architecture: component, whether it is deterministic, model-based or an integration, and what it does.
- Tools and permissions: tool, access level, purpose.
- Configuration notes and build plan with durations.

## 3. Testing and evaluation

- Evaluation set by category with case counts and examples.
- Metrics and pass criteria, set before testing.
- Adversarial and security cases.
- Shadow-run design.
- Triggers for rerunning the evaluation.

## 4. Human in the loop

- Reviewer, evidence shown, decisions available, sampling and escalation.

## 5. Governance

- Tier rationale, approval path, ownership and change control.

## 6. Security

- Permissions, data handling and threats specific to this agent.

## 7. Logging and monitoring

- Agent-specific log fields; KPIs, targets and alert thresholds.

## 8. Audit and controls

- Control objective, assertions, control description, evidence, and how the control will be tested.

## 9. Failure modes and fallback

- Failure modes with mitigations; manual fallback.

## 10. Rollout and success measures

- Stages with exit criteria; the measure of success.

## 11. Related documents

- Links to standards, runbooks and related plans.
