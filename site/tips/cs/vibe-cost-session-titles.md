---
id: vibe-cost-session-titles
tool: mistral-vibe
category: cache-economics
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni generované názvy session, pokud je nepotřebuješ"
---
# Vypni generované názvy session, pokud je nepotřebuješ

**Co to řeší**: Volání na pozadí přidávají požadavky, které na úloze nic neudělají.

**Stručně**: Interaktivní session udělá až dvě volání kvůli názvu. [session_logging] generate_titles = false je zruší.

**Proč to funguje**: Názvy běží na utility_models.title; když není nastavený, Vibe použije malý rychlý model Mistralu tam, kde ho nasazení poskytuje, a jinak model session. Headless běhy a subagenti název nedostávají.

**Postup**

1. Nastav [session_logging] generate_titles = false, nebo utility_models.title nasměruj na malý model.
2. Počítej s tím, že seznam sessions místo toho ukáže náhledy zpráv.

```text
[session_logging]
generate_titles = false
```

**Co tě to stojí**: Staré sessions se hůř hledají podle názvu. Úspora je malá.

**Jak ověřit, že to funguje**: Spusť session a potvrď, že seznam ukazuje náhled zprávy.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
