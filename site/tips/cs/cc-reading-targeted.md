---
id: cc-reading-targeted
tool: claude-code
category: reading-strategy
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Nejdřív hledej, potom otevři jen relevantní soubory"
---
# Nejdřív hledej, potom otevři jen relevantní soubory

**Co to řeší**: Čtení všech zdrojových souborů vytvoří velký výstup nástrojů dřív, než vůbec víš, co hledáš.

**Stručně**: Úzká cesta grep-open může snížit cenu i počet tool turnů bez ztráty kvality.

**Proč to funguje**: Hledání zúží množinu kandidátů, takže model čte celý obsah jen tam, kam ukazují stopy.

**Postup**

1. Hledej doménové pojmy, symboly a chybové hlášky.
2. Nejdřív čti strukturu: cesty, signatury, importy a volající, a teprve pak jen těla, která dokážeš zdůvodnit.
3. Otevři nejmenší odpovídající soubory.
4. Rozšiřuj, jen když odpověď zůstává nejednoznačná.

```text
Use Grep to locate the relevant symbol, open only matching files, and do not read unrelated files.
```

**Co tě to stojí**: Špatně zvolené hledané výrazy mohou minout neobvyklé pojmenování. Dynamické volání a metaprogramování mohou skrýt závislosti.

**Jak ověřit, že to funguje**: Zkontroluj, že odpověď uvádí správný soubor a konstanty, a pak porovnej celkovou cenu a počet volání ve třech bězích.

**Doklad úspory**: změřená benchmarkem; Tři běhy Sonnetu na variantu na testovacím projektu o 27 souborech; medián ceny nižší o 37,1 % a medián 5 oproti 10 tahům; všechny správně. Součty kontextu z cache byly paradoxně vyšší, takže to nevydávej za snížení surového počtu tokenů.

**Kontrola kvality**: úplná

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
