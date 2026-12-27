---
id: codex-delegation-disable-agents
tool: codex-cli
category: delegation
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni multi-agent, nebo ho zastropuj"
---
# Turn multi-agent off or cap it

**What it fixes**: Delegation can expand into many nested agents inside one task.

**In Czech**: [agents] enabled = false odstraní nástroje pro agenty. max_concurrent_threads_per_session je zastropuje.

**Why it works**: The agents table controls spawned threads. An enabled features.multi_agent_v2 setting takes precedence over enabled, and max_depth is ignored by V2.

**Do this**

1. Turn agents off for narrow tasks.
2. Otherwise cap it at 3 or lower; 3 is already the V2 default.
3. Check codex debug prompt-input to see that the tools are gone.

```text
[agents]
enabled = false
# or:
# max_concurrent_threads_per_session = 3
```

**What it costs you**: Independent work runs one step at a time.

**How to verify it worked**: Compare codex debug prompt-input with and without the key.

**Savings evidence**: unquantified; On 0.174.0, enabled = false shrank the rendered input by about 12,000 bytes in a test setup.

**Quality gate**: not_applicable

**Contradictions resolved**

- One user report describes 74 subagents and 5.39 billion recorded tokens in a single task; it was not reproduced here.

**Sources**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
- [Codex runaway delegation report](https://github.com/openai/codex/issues/38989), tier B, accessed 2026-12-27
