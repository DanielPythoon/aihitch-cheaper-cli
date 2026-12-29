---
id: opencode-context-compaction
tool: opencode
category: context-hygiene
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Komprimuj dřív pomocí většího bufferu"
---
# Compact earlier with a larger buffer

**What it fixes**: A long session resends a large history at every step.

**In Czech**: compaction.buffer je volná část okna; větší hodnota znamená dřívější kompakci.

**Why it works**: Older conversation is replaced by a summary; keep.tokens sets how much recent text stays. Version 2 ignores the old prune and tail_turns keys.

**Do this**

1. Raise buffer step by step.
2. Remove old prune keys from a version 1 config.

```text
{
  "compaction": { "auto": true, "buffer": "30%", "keep": { "tokens": 15000 } }
}
```

**What it costs you**: Compaction is lossy and the summary itself costs tokens. The values are examples.

**How to verify it worked**: Per-turn input tokens drop after compaction.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode compaction](https://opencode.ai/docs/compaction), tier A, accessed 2026-12-28
