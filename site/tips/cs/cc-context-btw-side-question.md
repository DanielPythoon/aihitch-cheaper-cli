---
id: cc-context-btw-side-question
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Verified on 2.1.238; minimum version not established"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vedlejší dotazy nenechávej v historii"
---
# Vedlejší dotazy nenechávej v historii

**Co to řeší**: Jednorázové vysvětlení může v dlouhé programovací session zatěžovat každý další požadavek.

**Stručně**: Pro jednorázové dotazy použij /btw, aby nenafukovaly hlavní konverzaci.

**Proč to funguje**: Příkaz /btw odpoví, aniž by výměnu přidal do historie konverzace.

**Postup**

1. Používej ho na definice, rychlé kontroly stavu nebo vysvětlení na jedno použití.
2. Rozhodnutí, která ovlivňují implementaci, nech v hlavním vlákně.

```text
/btw What does this compiler diagnostic mean?
```

**Co tě to stojí**: Odpověď není trvalou součástí kontextu session.

**Jak ověřit, že to funguje**: Spusť /context před vedlejší otázkou a po ní a ověř, že hlavní historie o tu výměnu nenarostla.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), úroveň A, ověřeno 2026-12-27
