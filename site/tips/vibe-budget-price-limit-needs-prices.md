---
id: vibe-budget-price-limit-needs-prices
tool: mistral-vibe
category: cost-guardrails
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Bez cen u modelu nehlídá --max-price nic"
---
# Give every model a price or --max-price guards nothing

**What it fixes**: A CI job sets --max-price, the model has no price, and the run is never stopped by cost.

**In Czech**: Model s cenou 0 se počítá jako zdarma a modely jen z katalogu Mistralu ceny nemají. Limit ceny je pak bez účinku.

**Why it works**: The limit adds up cost from the input_price, output_price and cached_input_price of each [[models]] entry. Prices default to 0, which the run treats as a free model. Catalog models carry no prices, and while the catalog lists models it replaces the built-in entries, so even Mistral Large 4 usually needs prices added.

**Do this**

1. Add a partial [[models]] entry with the alias and its current prices from the Mistral price list.
2. Do this for every model the run can use, subagent and compaction models included.
3. Run once with --output-dir and check that cost_usd in export.json is above zero.

```text
# ~/.vibe/config.toml (check the current price list before copying)
[[models]]
alias = "mistral-large-4-0"
input_price = 0.7
output_price = 2.1
cached_input_price = 0.07
```

**What it costs you**: Prices in the config go stale when the price list changes.

**How to verify it worked**: vibe -p 'small fixed task' --max-price 0.05 --output-dir out, then read cost_usd and outcome in out/export.json.

**Savings evidence**: unquantified; Mechanism read in the 3.2.9 source; no paid run was made.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe source: completion_budget.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/llm/completion_budget.py), tier A, accessed 2026-12-27
- [Mistral Vibe source: _runtime.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/app_server/_runtime.py), tier A, accessed 2026-12-27
- [Mistral Vibe source: model_catalog.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/layers/model_catalog.py), tier A, accessed 2026-12-27
