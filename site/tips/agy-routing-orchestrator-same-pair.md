---
id: agy-routing-orchestrator-same-pair
tool: agy-cli
category: model-routing
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20 (needs 1.5.17+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Jednoagentní režim: Planner i Executor na stejném modelu"
---
# Run single-agent by giving Planner and Executor the same model

**What it fixes**: Small tasks pay for a separate planning pass and for a high default thinking effort on both roles.

**In Czech**: V /model stejný model a Effort pro Planner i Executor vynechá fázi plánování a provedení. Výchozí Effort je high.

**Why it works**: Since 1.5.17, picking the same model and thinking Effort for both Orchestrator roles runs single-agent directly on that model; distinct Effort levels keep two-phase plan-and-execute. Since 1.5.15 the default Effort for both roles is high when available. The choice is saved under orchestrator in settings.json.

**Do this**

1. Open /model and select the Orchestrator row.
2. Set Planner and Executor to the same model and the same Effort, for example medium.
3. Switch back to two-phase mode for large multi-file changes.

```text
/model
# Orchestrator: Planner = Executor = <model>, Effort = medium
```

**What it costs you**: Without a planning pass, complex multi-file work can need more fixes.; Orchestrator is not available on Free and Plus; models and Effort levels depend on your plan.

**How to verify it worked**: Run the same small task in both modes and compare /usage, the diff, and the test result.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
- [Antigravity docs: Choose a model](https://antigravity.google/docs/models), tier A, accessed 2026-12-27
