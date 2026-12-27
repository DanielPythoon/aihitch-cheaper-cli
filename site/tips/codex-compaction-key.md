---
id: codex-compaction-key
tool: codex-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed-corrected
title_cs: "Použij skutečný klíč pro compaction a nevymýšlej magický limit"
---
# Use the real compaction key and avoid magic thresholds

**What it fixes**: Copied blog snippets can be ignored as unknown keys or trigger compaction at a poorly chosen point.

**In Czech**: Dokumentovaný klíč je model_auto_compact_token_limit, ne auto_compact_limit.

**Why it works**: Codex exposes the limit and its total/body_after_prefix scope, and model_post_turn_compact_threshold_percent for compaction after a final answer (see codex-context-post-turn-compact).

**Do this**

1. Keep the default until telemetry shows a problem.
2. If tuning, record model window and compaction frequency.
3. Change one variable and validate long-session correctness.

```text
# Schematic only; keep commented until you have a measured integer.
# model_auto_compact_token_limit = YOUR_MEASURED_INTEGER
# model_auto_compact_token_limit_scope = "total"
```

**What it costs you**: Too low compacts repeatedly; too high risks an abrupt window limit.

**How to verify it worked**: Use strict config validation, then monitor actual compactions and post-compact rereads.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Publishing 150k-200k as a universal optimum has no primary evidence.

**Contradictions resolved**

- The seed named auto_compact_limit; current primary documentation uses model_auto_compact_token_limit.

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-12-27
- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
