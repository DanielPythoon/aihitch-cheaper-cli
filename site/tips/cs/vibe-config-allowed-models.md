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
# Výběr modelů omez přes allowed_models

**Co to řeší**: Ve sdíleném prostředí si někdo na rutinní práci vybere drahý model.

**Stručně**: allowed_models porovnává názvy modelů a aliasy z katalogu, ne tvoje lokální aliasy, a je to způsob, jak skrýt modely z katalogu.

**Proč to funguje**: Vzory glob a re: se porovnávají s celými kanonickými názvy a aliasy z katalogu; vzor, který ničemu neodpovídá, jen vypíše varování.

**Postup**

1. Vyjmenuj modely, které tým smí používat.
2. Sleduj varování o vzorech, které ničemu neodpovídají.
3. Když to musí platit, vynuť to přes spravovanou konfiguraci.

```text
allowed_models = ["mistral-large-*"]
```

**Co tě to stojí**: Skrytý model může být i ten levnější, který jsi chtěl. Uživatelskou konfiguraci lze upravit; vynutí to jen spravovaná konfigurace.

**Jak ověřit, že to funguje**: Otevři /model a potvrď, že skryté modely zmizely.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
