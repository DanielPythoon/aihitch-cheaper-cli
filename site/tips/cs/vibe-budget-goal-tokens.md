---
id: vibe-budget-goal-tokens
tool: mistral-vibe
category: cost-guardrails
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Zastropuj rozpočet tokenů pro /goal"
---
# Zastropuj rozpočet tokenů pro /goal

**Co to řeší**: Autonomní cíl bez rozpočtu pracuje dál, dokud si toho někdo nevšimne.

**Stručně**: max_goal_token_budget omezí, co smí /goal nastavit, a platí i pro cíl bez rozpočtu.

**Proč to funguje**: Když není nastaveno, je povolený jakýkoli rozpočet a cíl bez rozpočtu žádný nemá.

**Postup**

1. Nastav strop, který jsi ochotný zaplatit.
2. Pro jednotlivý projekt ho zvyšuj jen s důvodem podloženým měřením.

```text
max_goal_token_budget = 2000000
```

**Co tě to stojí**: Dlouhá oprávněná úloha se zastaví předčasně.

**Jak ověřit, že to funguje**: Vytvoř cíl bez rozpočtu a zkontroluj, že hlásí tento strop.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
