---
id: opencode-reasoning-variants
tool: opencode
category: reasoning-budget
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Na jednoduché úlohy zvol nižší variantu modelu"
---
# Choose a lower model variant for simple runs

**What it fixes**: Trivial tasks run with the most thinking.

**In Czech**: provider/model#variant vybírá volby, třeba míru uvažování.

**Why it works**: Variants are named options for one model. Not every model has the same names, and the root model setting keeps no variant.

**Do this**

1. Check the variants of your model.
2. Set the variant per run or per agent.

```text
opencode run --model provider/model#low "rename this function"
```

**What it costs you**: Less reasoning can give worse answers on hard tasks.

**How to verify it worked**: Compare opencode stats --cost.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode models](https://opencode.ai/docs/models), tier A, accessed 2026-12-28
