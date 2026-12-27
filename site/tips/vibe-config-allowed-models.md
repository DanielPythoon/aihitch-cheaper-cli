---
id: vibe-config-allowed-models
tool: mistral-vibe
category: model-routing
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Výběr modelů omez přes allowed_models"
---
# Restrict selectable models with allowed_models

**What it fixes**: In a shared setup someone picks an expensive model for routine work.

**In Czech**: allowed_models porovnává názvy modelů a aliasy z katalogu, ne tvoje lokální aliasy, a je to způsob, jak skrýt modely z katalogu.

**Why it works**: Glob and re: patterns are matched in full against canonical names and catalog aliases; a pattern matching nothing only warns.

**Do this**

1. List the models the team may use.
2. Watch the warning about patterns that match nothing.
3. Enforce through managed config if it must hold.

```text
allowed_models = ["mistral-large-*"]
```

**What it costs you**: A hidden model can also be the cheaper one you wanted.; A user config can be edited; only managed config enforces it.

**How to verify it worked**: Open /model and confirm hidden models are gone.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
