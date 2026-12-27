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
# Vyplň cached_input_price, ať odhad počítá cache

**Co to řeší**: Odhad vypadá mnohem dráž než skutečný účet, takže limity zasáhnou brzy a srovnání klamou.

**Stručně**: Bez cached_input_price se tokeny z cache v /status, --max-price i v odhadu cílů počítají za plnou cenu.

**Proč to funguje**: cached_input_price je nepovinné; když chybí, odhad použije input_price.

**Postup**

1. U každého oceněného modelu přidej cached_input_price vedle input_price.
2. Po změně ceníku ho znovu zkontroluj.

```text
[[models]]
alias = "mistral-large-4-0"
input_price = 0.7
output_price = 2.1
cached_input_price = 0.07
```

**Co tě to stojí**: Mění se tím odhad, ne to, co provider účtuje.

**Jak ověřit, že to funguje**: Porovnej cost_usd v export.json u dlouhého běhu před přidáním klíče a po něm.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe source: completion_budget.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/llm/completion_budget.py), úroveň A, ověřeno 2026-12-27
