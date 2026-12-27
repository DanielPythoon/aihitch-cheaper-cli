---
id: agy-reasoning-effort-budget
tool: agy-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav --effort v agy podle složitosti úkolu"
---
# Nastav --effort v agy podle složitosti úkolu

**Co to řeší**: Uvažování na úrovni high nebo max u jednoduchého formátování, přejmenování nebo vyhledání souboru plýtvá tokeny na přemýšlení a zpomaluje vibe coding.

**Stručně**: Použij --effort low|medium|high|xhigh|max při startu nebo /effort v session, aby mechanické úpravy nepálily hluboký thinking budget.

**Proč to funguje**: --effort omezuje, kolik vnitřního uvažování si model na tah přidělí.

**Postup**

1. Deterministické úpravy spouštěj přes agy --effort low.
2. high, xhigh a max si nech na ladění napříč soubory a architekturu.
3. V interaktivní session zkontroluj /effort před dlouhým plánováním.

```text
agy --effort low -i "Format and add types to utils.ts"
```

**Co tě to stojí**: Příliš nízký effort u záludných chyb může způsobit opakované tahy navíc.

**Jak ověřit, že to funguje**: Na stejném vyhledávání porovnej odezvu a úbytek kvóty v /usage mezi --effort low a --effort high.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Choose a model](https://antigravity.google/docs/models), úroveň A, ověřeno 2026-12-27
