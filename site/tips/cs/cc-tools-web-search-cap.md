---
id: cc-tools-web-search-cap
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav menší limit webového hledání"
---
# Nastav menší limit webového hledání

**Co to řeší**: Rozvětvená rešerše může spustit desítky vyhledávání, jejichž výsledky všechny skončí v kontextu, mnohem víc, než odpověď potřebuje.

**Stručně**: CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION sníží výchozí strop 200 hledání, který sdílí hlavní konverzace i subagenti.

**Proč to funguje**: Každý výsledek WebSearch jsou vstupní tokeny. Po dosažení stropu další vyhledávání nic neudělají a Claude dostane pokyn pokračovat s tím, co má, uvést to v odpovědi a požádat tě o zvýšení limitu, pokud potřebuje víc. Není to pevný rozpočet na session: od v2.1.290 se v interaktivním terminálu doplňuje asi o 100 volání za hodinu a s -p platí pro každý tah zvlášť. Proměnná přijímá libovolné kladné celé číslo.

**Postup**

1. Zvol strop, který odpovídá tvé běžné rešerši, například 20.
2. Nastav ho v shellu nebo v env v nastavení.
3. Raději ho zvyš pro jednu session s hlubokou rešerší, než abys všude držel 200.
4. Když v interaktivní session nechceš doplňování, nastav CLAUDE_CODE_WEB_SEARCH_REFILLS_PER_HOUR=0 (v2.1.290+).

```text
export CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION=20
// or ~/.claude/settings.json
{ "env": { "CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION": "20" } }
```

**Co tě to stojí**: Po dosažení stropu Claude odpovídá z toho, co už našel; otázky citlivé na aktuálnost mohou potřebovat vyšší strop.

**Jak ověřit, že to funguje**: Požádej o širokou rešerši se stropem 3; Claude by měl přestat vyhledávat a uvést, že narazil na limit.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
- [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference), úroveň A, ověřeno 2026-12-27
