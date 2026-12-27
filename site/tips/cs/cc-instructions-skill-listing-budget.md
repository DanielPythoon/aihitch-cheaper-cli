---
id: cc-instructions-skill-listing-budget
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Zastropuj výpis skillů"
---
# Zastropuj výpis skillů

**Co to řeší**: Pluginy přidávají spoustu dlouhých popisů, které jsou v každém požadavku.

**Stručně**: skillListingBudgetFraction (výchozí 0,01) a skillListingMaxDescChars omezují, kolik kontextu zabere seznam skillů.

**Proč to funguje**: Když seznam přesáhne svůj podíl okna, jména zůstanou a popisy nejméně používaných skills se vypustí.

**Postup**

1. Spusť /doctor a podívej se na velikost seznamu.
2. Než snížíš podíl, sniž strop znaků na jeden skill.
3. Nejdřív odstraň nepoužívané pluginy.

```text
{
  "skillListingBudgetFraction": 0.005,
  "skillListingMaxDescChars": 200
}
```

**Co tě to stojí**: Zkrácené popisy zhoršují automatický výběr skillu.

**Jak ověřit, že to funguje**: Spusť /doctor a /context před změnou a po ní.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), úroveň A, ověřeno 2026-12-27
- [Extend Claude with skills](https://code.claude.com/docs/en/skills), úroveň A, ověřeno 2026-12-27
