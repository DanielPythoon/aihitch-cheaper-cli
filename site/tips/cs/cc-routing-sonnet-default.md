---
id: cc-routing-sonnet-default
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: "Claude Code 2.1.354+ for Sonnet 5.6 and Opus 5.6"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Běžnou implementaci začínej na Sonnetu"
---
# Běžnou implementaci začínej na Sonnetu

**Co to řeší**: Když ze zvyku používáš nejsilnější model, platíš víc za rutinní úpravy, testy a procházení repozitáře.

**Stručně**: Opus si nech na práci, kde jeho schopnosti skutečně zvýší šanci na správný výsledek.

**Proč to funguje**: Volba modelu mění cenu tokenu a často i množství provedeného uvažování. V API má Sonnet 5.6 ceníkovou cenu 2 USD za milion vstupních a 10 USD za milion výstupních tokenů, Opus 5.6 4 a 20 USD (ověřeno 2026-12-27).

**Postup**

1. Ohraničenou implementaci začni na Sonnetu.
2. Na silnější model přejdi, až když máš doklad o nejednoznačnosti, neúspěšné diagnostice nebo architektonickém riziku.
3. Důvody přechodu zaznamenávej v benchmarcích.

```text
claude --model sonnet
```

**Co tě to stojí**: Neúspěšný levný pokus a následné opakování na Opusu může stát víc než začít rovnou na Opusu.

**Jak ověřit, že to funguje**: Pusť stejnou přijatou úlohu na obou modelech a porovnej cenu za správně dokončený výsledek, ne za jeden tah.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), úroveň A, ověřeno 2026-12-27
- [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), úroveň A, ověřeno 2026-12-27
