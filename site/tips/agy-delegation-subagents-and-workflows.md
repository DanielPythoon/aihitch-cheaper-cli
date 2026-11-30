---
id: agy-delegation-subagents-and-workflows
tool: agy-cli
category: delegation
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Subagenty a run_workflow směruj na Flash / Flash-Lite a /swarm spouštěj vědomě"
---
# Pin subagents and run_workflow to Flash / Flash-Lite; start /swarm deliberately

**What it fixes**: Default inherit subagents and unbounded /swarm teams burn 5-hour quotas fast on multi-file sweeps.

**In Czech**: Read-only subagenty a fan-out v run_workflow připni na flash nebo flash_lite se schématem a /swarm spouštěj jen na skutečně paralelní práci.

**Why it works**: Subagents (.agents/agents/*.md) and run_workflow support model tiers (flash_lite, flash, pro) plus JSON schema outputs; Antigravity notes a swarm can use far more quota than a single agent.

**Do this**

1. Use model: flash or flash_lite for read-only codebase sweeps and fan-outs.
2. Require compact structured outputs (schema or max bullets) instead of transcripts.
3. Reserve /swarm for truly parallel edits in share or branch workspaces.

```text
agy agent
# In run_workflow: agent(..., model="flash_lite", schema={"type": "string"})
```

**What it costs you**: Flash-Lite can miss subtle semantics on unfamiliar codebases.; A swarm multiplies quota use even when each worker is cheap.

**How to verify it worked**: Inspect /usage before and after a Flash-Lite subagent sweep versus an inherited parent run.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: Custom subagents](https://antigravity.google/docs/subagents), tier A, accessed 2026-11-29
- [Antigravity docs: Swarm](https://antigravity.google/docs/swarm), tier A, accessed 2026-11-29
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-11-29
