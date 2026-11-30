---
id: codex-model-routing
tool: codex-cli
category: model-routing
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Směruj úlohy podle výkonnostního tieru"
---
# Route by capability tier

**What it fixes**: One model default ignores the large price/capacity gap between routine and difficult tasks.

**In Czech**: Pro ohraničenou práci použij menší aktuální Codex model; frontier model nech tam, kde by chyba znamenala drahé předělávání.

**Why it works**: Current Codex pricing assigns different token/credit rates to Luna, Terra, and Sol tiers.

**Do this**

1. Build fast/default/deep profile files.
2. Route lookup and formatting to the smallest validated model.
3. Escalate on failed acceptance tests, not on instinct.

```text
# ~/.codex/fast.config.toml
model = "gpt-5.6-luna"
model_reasoning_effort = "low"
```

**What it costs you**: Model availability and names change; revisit monthly.; A failed cheap attempt can erase the saving.

**How to verify it worked**: Benchmark cost or subscription credits per accepted task across the tiers.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-08-21
- [Codex advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), tier A, accessed 2026-08-21
