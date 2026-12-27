---
id: agy-delegation-subagents-and-workflows
tool: agy-cli
category: delegation
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Subagenty směruj na Flash a /swarm spouštěj vědomě"
---
# Pin subagents to Flash; start /swarm deliberately

**What it fixes**: Default inherit subagents and unbounded /swarm teams burn 5-hour quotas fast on multi-file sweeps.

**In Czech**: Read-only subagenty připni na tier flash se stručným výstupem a /swarm spouštěj jen na skutečně paralelní práci.

**Why it works**: Subagents (.agents/agents/*.md) take a model tier: inherit, flash or pro; Antigravity notes a swarm can use far more quota than a single agent.

**Do this**

1. Use model: flash in the agent definition for read-only codebase sweeps and fan-outs; list the allowed tools under tools if read-only must be enforced.
2. Require compact structured outputs (schema or max bullets) instead of transcripts.
3. Reserve /swarm for truly parallel edits in share or branch workspaces.

```text
# .agents/agents/scout.md
---
name: scout
description: Read-only codebase search, returns paths and line numbers
model: flash
---
Return at most 10 findings with path:line.

# list agents
agy agent
```

**What it costs you**: A flash tier can miss subtle semantics on unfamiliar codebases.; A swarm multiplies quota use even when each worker is cheap.; Swarm workers run on the conversation model unless you ask otherwise, not on the subagent pin.

**How to verify it worked**: Inspect /usage before and after a Flash subagent sweep versus an inherited parent run.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: Custom subagents](https://antigravity.google/docs/subagents), tier A, accessed 2026-12-27
- [Antigravity docs: Swarm](https://antigravity.google/docs/swarm), tier A, accessed 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-27
