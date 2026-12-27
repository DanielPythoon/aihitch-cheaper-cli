---
id: codex-context-compact-limit-scope
tool: codex-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: medium
origin: new
title_cs: "Do limitu počítej jen růst nad stálý prefix"
---
# Count only growth after the carried prefix

**What it fixes**: A large fixed prefix uses up a low limit and causes repeated compaction.

**In Czech**: model_auto_compact_token_limit_scope = body_after_prefix uplatní limit jen na to, co přibylo po přeneseném prefixu.

**Why it works**: total counts the whole context; body_after_prefix counts sampled output and later growth in the current window.

**Do this**

1. Set the scope together with a measured token limit.
2. Watch how often compaction runs.

```text
model_auto_compact_token_limit = 120000
model_auto_compact_token_limit_scope = "body_after_prefix"
```

**What it costs you**: The full context can grow larger than the number suggests.

**How to verify it worked**: Count compaction events in a long session before and after.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
