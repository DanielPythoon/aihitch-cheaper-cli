---
id: vibe-tools-disable-skills
tool: mistral-vibe
category: tool-layer
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni skilly, které úloha nepotřebuje"
---
# Vypni skilly, které úloha nepotřebuje

**Co to řeší**: Každý nainstalovaný skill přidává do promptu své jméno a popis.

**Stručně**: enabled_skills a disabled_skills fungují globálně i pro agenta a berou i vzory.

**Proč to funguje**: Modelu se nabízejí jen zapnuté skills.

**Postup**

1. Sepiš, co skutečně používáš.
2. Zbytek vypni globálně nebo v souboru agenta.

```text
disabled_skills = ["experimental-*"]
# or allow only a few:
# enabled_skills = ["vibe", "review-*"]
```

**Co tě to stojí**: Vypnutý skill nepomůže, ani když by mohl.

**Jak ověřit, že to funguje**: V nové session porovnej /context před a po.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
