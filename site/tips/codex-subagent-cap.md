---
id: codex-subagent-cap
tool: codex-cli
category: delegation
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav strop concurrency"
---
# Set a concurrency ceiling

**What it fixes**: A broad delegation prompt can spawn more workers than the budget justifies.

**In Czech**: Omez současné Codex workery, aby chyba v plánu nekontrolovaně nenásobila spotřebu contextu.

**Why it works**: agents.max_concurrent_threads_per_session limits how many subagent threads run at once, not counting the primary thread; max_threads is its legacy alias.

**Do this**

1. Set the smallest ceiling that covers the independently scoped work.
2. Raise only after measuring aggregate usage and latency.
3. Give every role a stop condition; 3 is already the V2 default, so go lower to restrict V2 further.

```text
[agents]
max_concurrent_threads_per_session = 3
```

**What it costs you**: Lower concurrency increases wall-clock time.

**How to verify it worked**: Run one bounded delegation and count simultaneous workers plus aggregate turn usage.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-12-27
- [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), tier A, accessed 2026-12-27
