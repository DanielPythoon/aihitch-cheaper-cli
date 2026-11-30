---
id: codex-compaction-key
tool: codex-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed-corrected
title_cs: "Použij skutečný klíč pro compaction a nevymýšlej magický limit"
---
# Use the real compaction key and avoid magic thresholds

**What it fixes**: Copied blog snippets can be ignored as unknown keys or trigger compaction at a poorly chosen point.

**In Czech**: Dokumentovaný klíč je model_auto_compact_token_limit, ne auto_compact_limit.

**Why it works**: Codex exposes the limit and its total/body_after_prefix scope in current config reference.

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

- T
- h
- e
-  
- s
- e
- e
- d
-  
- n
- a
- m
- e
- d
-  
- a
- u
- t
- o
- _
- c
- o
- m
- p
- a
- c
- t
- _
- l
- i
- m
- i
- t
- ;
-  
- c
- u
- r
- r
- e
- n
- t
-  
- p
- r
- i
- m
- a
- r
- y
-  
- d
- o
- c
- u
- m
- e
- n
- t
- a
- t
- i
- o
- n
-  
- u
- s
- e
- s
-  
- m
- o
- d
- e
- l
- _
- a
- u
- t
- o
- _
- c
- o
- m
- p
- a
- c
- t
- _
- t
- o
- k
- e
- n
- _
- l
- i
- m
- i
- t
- .

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-08-21
