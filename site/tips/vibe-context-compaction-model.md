---
id: vibe-context-compaction-model
tool: mistral-vibe
category: model-routing
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Souhrny nech psát levnějším modelem"
---
# Summarize with a cheaper compaction model

**What it fixes**: Compaction of a long history runs on the strongest model although a summary rarely needs it.

**In Czech**: compaction_model nechá psát souhrn historie jiný model stejného poskytovatele.

**Why it works**: The compaction model must use the same provider as the active model, otherwise Vibe warns and uses the active model.

**Do this**

1. Pick a smaller model your catalog or config lists.
2. Give it prices so limits count it.
3. Check that the first turn after compaction does not reread everything.

```text
[compaction_model]
name = "<smaller-model-id>"
provider = "mistral"
alias = "compaction"
```

**What it costs you**: A weak summary causes rereads and repeated work.

**How to verify it worked**: Run /compact and check that no warning says the active model is used instead.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py), tier A, accessed 2026-12-27
