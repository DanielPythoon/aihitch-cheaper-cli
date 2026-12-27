---
id: vibe-delegation-cap-subagents
tool: mistral-vibe
category: delegation
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž limity subagentů z 32"
---
# Lower the subagent limits from 32

**What it fixes**: A broad request can fan out to dozens of agents, each with its own context.

**In Czech**: max_subagents i max_concurrent_subagents mají výchozí hodnotu 32. enable_subagents = false delegaci vypne úplně.

**Why it works**: max_subagents caps how many are alive, max_concurrent_subagents how many run a turn at once. A spawn over the alive limit closes the longest waiting one.

**Do this**

1. Set both to 3 for everyday work.
2. Turn subagents off for small repositories and narrow tasks.
3. Raise the limit only for a deliberate, measured fan-out.

```text
# ~/.vibe/config.toml
max_subagents = 3
max_concurrent_subagents = 3
# or: enable_subagents = false
```

**What it costs you**: Wide independent work finishes later.

**How to verify it worked**: VIBE_STRICT_CONFIG=1 accepts the keys; then ask for a ten-way fan-out and confirm no more than three run.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), tier A, accessed 2026-12-27
