---
id: grok-workflow-disable-goal-workflows
tool: grok-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni /goal a workflows tam, kde nechceš dlouhé běhy"
---
# Disable /goal and workflows where long runs are not wanted

**What it fixes**: On a shared machine or a tight quota, one open-ended objective can consume the weekly pool.

**In Czech**: /goal a workflows běží mnoho kol nebo se rozvětví na subagenty.

**Why it works**: /goal works across rounds until it judges the objective met; a goal can be paused but not removed. GROK_GOAL=0 or [goal] enabled = false removes /goal; [workflows] enabled = false or GROK_WORKFLOWS=0 disables workflows. --agent-budget caps a workflow run.

**Do this**

1. Disable both on shared or CI machines.
2. Where you keep them, write a verifiable end state.
3. Start workflows with --agent-budget.

```text
# ~/.grok/config.toml
[goal]
enabled = false
[workflows]
enabled = false
```

**What it costs you**: You lose long autonomous runs and /deep-research.

**How to verify it worked**: /goal is no longer offered and /workflows is unavailable.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), tier A, accessed 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
