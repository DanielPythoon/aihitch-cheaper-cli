---
id: vibe-config-retired-compaction-prompt
tool: mistral-vibe
category: configuration
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Smaž compaction_prompt_id, nic nedělá"
---
# Remove compaction_prompt_id: it does nothing

**What it fixes**: You believe summaries follow your instructions while the built-in prompt is used.

**In Czech**: Nastavení je zrušené, vlastní prompt pro souhrn už neplatí.

**Why it works**: The key is still accepted for older configs, has no effect and is reported as no longer used.

**Do this**

1. Delete the key.
2. Put what must survive into AGENTS.md or a handoff file.

```text
# remove this line:
# compaction_prompt_id = "my-compact"
```

**What it costs you**: No material trade-off beyond verification time was identified.

**How to verify it worked**: VIBE_STRICT_CONFIG=1 names the key while it is present.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), tier A, accessed 2026-12-27
- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), tier A, accessed 2026-12-27
