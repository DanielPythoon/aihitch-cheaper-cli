---
id: codex-subagent-defaults
tool: codex-cli
category: model-routing
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Dej Codex subagentům levnější defaulty"
---
# Give Codex subagents cheaper defaults

**What it fixes**: Routine delegated scans can inherit a frontier parent model and high reasoning budget.

**In Czech**: Nastav default_subagent_model a default_subagent_reasoning_effort nezávisle na parentovi.

**Why it works**: The [agents] table provides explicit default model and effort settings for spawned roles.

**Do this**

1. Choose a smaller current model for deterministic read-only roles.
2. Set low or medium reasoning.
3. Override demanding specialist roles individually.

```text
[agents]
default_subagent_model = "gpt-6-luna"
default_subagent_reasoning_effort = "low"
```

**What it costs you**: A weak default can reduce delegated recall and increase retries.

**How to verify it worked**: Spawn a read-only role and inspect its model/usage; test it against hard repository naming cases.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-12-27
- [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), tier A, accessed 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-12-27
- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
