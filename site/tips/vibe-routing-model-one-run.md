---
id: vibe-routing-model-one-run
tool: mistral-vibe
category: model-routing
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Model přepni jen na jeden běh"
---
# Switch models for one run without saving it

**What it fixes**: A one-off switch to a stronger model silently becomes the default for all later work.

**In Czech**: --model ALIAS platí na jeden běh. Ve výběru /model klávesa s nechá volbu jen pro session, Enter ji uloží.

**Why it works**: The command line override is never persisted; the picker offers both a saved and a session-only choice.

**Do this**

1. Start one-off runs with --model.
2. In /model press s, not Enter.
3. Check active_model in config.toml if costs rise unexpectedly.

```text
vibe --model mistral-large-4-0
# in the /model picker: s = this session only
```

**What it costs you**: No material trade-off beyond verification time was identified.

**How to verify it worked**: Exit, start vibe again and confirm /model still shows the previous default.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), tier A, accessed 2026-12-27
