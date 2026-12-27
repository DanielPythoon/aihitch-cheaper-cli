---
id: cross-no-naive-truncation
tool: cross-tool
category: cache-economics
evidence: VERIFIED
applies_from: "Study published 2026-07; rechecked 2026-12-27"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nezaměňuj méně raw tokenů za nižší cenu"
---
# Nezaměňuj méně raw tokenů za nižší cenu

**Co to řeší**: Nástroje na zmenšování tokenů se často hodnotí podle odstraněných bajtů místo podle účtovaného provozu a přesnosti úlohy.

**Stručně**: Komprese může zničit cache reuse nebo důkazy a zvýšit retry, i když tool output klesne.

**Proč to funguje**: Párová studie celého průběhu (2 848 analyzovaných běhů) zjistila, že 38% snížení surového výstupu nástrojů provázela o 6,8 % vyšší účtovaná cena a na její podmnožině SWE-bench Go i nižší úspěšnost záplat.

**Postup**

1. Zachovej stabilní prefixy a rozhodující doklady.
2. Měř účtované zápisy a čtení z cache i opakování.
3. Zmenšovače, které neprojdou kritérii správnosti, odmítni.

```text
Before enabling a reducer, benchmark three accepted runs and report cache creation, cache reads, total output, retries, and correctness.
```

**Co tě to stojí**: Výběrové filtrování zůstává užitečné, když zachová příčinné doklady i strukturu cache.

**Jak ověřit, že to funguje**: Zopakuj to na svém repozitáři; procenta z článku nezobecňuj nad rámec jeho 103 úloh a sedmi repozitářů.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Počítat odstraněné tokeny jako úsporu: v citované studii největší kompresní nastavení ubralo 38,4 % tokenů z výstupu nástrojů a účtovalo se o 6,8 % víc.

**Zdroje**

- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), úroveň B, ověřeno 2026-12-27
