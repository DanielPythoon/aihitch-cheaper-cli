---
id: cross-delegation-depth-one-three
tool: cross-tool
category: delegation
evidence: VERIFIED
applies_from: "Cross-tool 2026-11-29"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: new
title_cs: "Jedna úroveň a nejvýš tři paralelní subagenti"
---
# One level, at most three parallel subagents

**What it fixes**: Each subagent has its own context, so fan-out multiplies spend.

**In Czech**: Všechna tři CLI umí delegaci omezit, jejich výchozí hodnoty se ale hodně liší.

**Why it works**: Claude Code has concurrency (default 64) and depth (default 3) variables, Vibe max_subagents (default 32). Codex has the [agents] table: V2 already defaults to 3 subagents at once, V1 to 6, and depth to 1, which V2 ignores.

**Do this**

1. Apply the limit in every tool you use.
2. Delegate only independent questions.

```text
# Claude Code
export CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=3
export CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1
# Codex config.toml
[agents]
max_concurrent_threads_per_session = 3
# Vibe config.toml
max_subagents = 3
max_concurrent_subagents = 3
```

**What it costs you**: Wide tasks take longer.

**How to verify it worked**: Ask each tool for a wide fan-out and count the running agents.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
- [Codex source: core config resolution (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/config/mod.rs), tier A, accessed 2026-12-27
- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), tier A, accessed 2026-12-27
