---
id: vibe-cache-cached-input-price
tool: mistral-vibe
category: measurement
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vyplň cached_input_price, ať odhad počítá cache"
---
# Set cached_input_price so estimates count the cache

**What it fixes**: The estimate looks far more expensive than the real bill, so limits fire early and comparisons mislead.

**In Czech**: Bez cached_input_price se tokeny z cache v /status, --max-price i v odhadu cílů počítají za plnou cenu.

**Why it works**: cached_input_price is optional; when it is omitted the estimate falls back to input_price.

**Do this**

1. Add cached_input_price next to input_price for each priced model.
2. Recheck it after a price change.

```text
[[models]]
alias = "mistral-large-4-0"
input_price = 0.7
output_price = 2.1
cached_input_price = 0.07
```

**What it costs you**: It changes the estimate, not what the provider charges.

**How to verify it worked**: Compare cost_usd in export.json of a long run before and after adding the key.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe source: completion_budget.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/llm/completion_budget.py), tier A, accessed 2026-12-27
