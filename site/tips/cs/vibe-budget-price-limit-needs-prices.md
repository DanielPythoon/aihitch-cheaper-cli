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
# Bez cen u modelu nehlídá --max-price nic

**Co to řeší**: CI úloha nastaví --max-price, model nemá cenu a běh se kvůli nákladům nikdy nezastaví.

**Stručně**: Model s cenou 0 se počítá jako zdarma a modely jen z katalogu Mistralu ceny nemají. Limit ceny je pak bez účinku.

**Proč to funguje**: Limit sčítá náklady z input_price, output_price a cached_input_price každé položky [[models]]. Ceny mají výchozí hodnotu 0, kterou běh bere jako model zdarma. Modely z katalogu ceny nemají, a dokud katalog nějaké modely uvádí, nahrazuje vestavěné položky, takže ceny je obvykle potřeba doplnit i u Mistral Large 4.

**Postup**

1. Přidej částečnou položku [[models]] s aliasem a jeho aktuálními cenami z ceníku Mistralu.
2. Udělej to pro každý model, který běh může použít, včetně modelů pro subagenty a kompakci.
3. Spusť jednou s --output-dir a zkontroluj, že cost_usd v export.json je větší než nula.

```text
# ~/.vibe/config.toml (check the current price list before copying)
[[models]]
alias = "mistral-large-4-0"
input_price = 0.7
output_price = 2.1
cached_input_price = 0.07
```

**Co tě to stojí**: Ceny v konfiguraci zastarají, když se ceník změní.

**Jak ověřit, že to funguje**: vibe -p 'small fixed task' --max-price 0.05 --output-dir out a pak v out/export.json přečti cost_usd a outcome.

**Doklad úspory**: nevyčíslená; Mechanismus dohledán ve zdrojovém kódu 3.2.9; žádný placený běh neproběhl.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: completion_budget.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/llm/completion_budget.py), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: _runtime.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/app_server/_runtime.py), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: model_catalog.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/layers/model_catalog.py), úroveň A, ověřeno 2026-12-27
