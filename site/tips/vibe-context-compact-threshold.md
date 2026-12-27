---
id: vibe-context-compact-threshold
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "auto_compact_threshold nastav u modelu"
---
# Set auto_compact_threshold on the model entry

**What it fixes**: History grows to hundreds of thousands of tokens and every turn re-reads it.

**In Czech**: Práh u modelu má přednost před globálním. Vestavěný Mistral Large 4 má vlastní (400 000), takže samotný globální klíč ho nezmění.

**Why it works**: The top-level auto_compact_threshold is a fallback for models without their own; catalog entries can bring their own. 0 is rejected: compaction cannot be turned off.

**Do this**

1. Add the threshold to the [[models]] entry you actually use.
2. Start around 150,000 and watch whether compaction loses needed detail.

```text
[[models]]
alias = "mistral-large-4-0"
auto_compact_threshold = 150000
```

**What it costs you**: Earlier compaction can drop details and cause rereads.

**How to verify it worked**: Check /context and confirm compaction starts near the new value.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), tier A, accessed 2026-12-27
- [Mistral Vibe source: model_catalog.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/layers/model_catalog.py), tier A, accessed 2026-12-27
