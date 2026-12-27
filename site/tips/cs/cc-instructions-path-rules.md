---
id: cc-instructions-path-rules
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Pravidla omez na soubory, kterých se týkají"
---
# Pravidla omez na soubory, kterých se týkají

**Co to řeší**: Jeden globální soubor s pokyny postupně nasbírá protichůdná a nepodstatná doménová pravidla.

**Stručně**: Path-scoped rules nenačítají frontendové, databázové a release pokyny do každého úkolu.

**Proč to funguje**: Vnořené paměťové soubory a pravidla se načítají podle umístění v repozitáři a rozsahu cest.

**Postup**

1. Vyčleň doménová pravidla z kořenového CLAUDE.md.
2. Umísti vnořené soubory CLAUDE.md blízko jejich kódu nebo použij pravidla vázaná na cesty.
3. Průřezová omezení nech v kořeni.

```text
.claude/rules/frontend.md
.claude/rules/database.md
```

**Co tě to stojí**: Špatně zvolený rozsah může skrýt pravidlo, které mělo být globální.

**Jak ověřit, že to funguje**: Otevři úlohu mimo daný rozsah cest a v /context potvrď, že pravidlo chybí.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage Claude's memory](https://code.claude.com/docs/en/memory), úroveň A, ověřeno 2026-12-27
