---
id: cc-reading-file-read-cap
tool: claude-code
category: reading-strategy
evidence: REPORTED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zmenši limit tokenů na jedno čtení velkých souborů"
---
# Zmenši limit tokenů na jedno čtení velkých souborů

**Co to řeší**: Jedno Read velkého generovaného nebo převzatého souboru může přidat až 25 000 tokenů, které pak nese zbytek session.

**Stručně**: CLAUDE_CODE_FILE_READ_MAX_OUTPUT_TOKENS pod výchozími 25 000 tokeny přiměje Clauda číst velké soubory po částech, ne celé najednou.

**Proč to funguje**: Jedno Read je omezené výchozím limitem nejméně 25 000 tokenů, nebo hodnotou této proměnné, a větší soubory Claude čte po stránkách pomocí offset a limit. Nižší strop ho tlačí číst jen stránky, které potřebuje.

**Postup**

1. Použij ho v repozitářích s velkými generovanými, datovými nebo logovými soubory.
2. Začni kolem 10000 a sleduj, jestli úlohy nepotřebují mnoho čtecích tahů navíc.
3. Spoj to s cíleným čtením (nejdřív grep, pak rozsah).

```text
export CLAUDE_CODE_FILE_READ_MAX_OUTPUT_TOKENS=10000
```

**Co tě to stojí**: Víc menších čtení může stát tahy navíc, když Claude opravdu potřebuje celý soubor. Čtení s allow_large může strop přesto překročit, když je v kontextu místo.

**Jak ověřit, že to funguje**: Zeptej se Claude na jednu funkci ve velmi velkém souboru a zkontroluj, že volání Read používají offset a limit místo jednoho úplného přečtení.

**Doklad úspory**: nevyčíslená; Zdokumentovaný mechanismus; účinek na 2.1.332 nebyl lokálně spuštěn a starší hlášení uvádělo, že nástroj Read proměnnou ignoruje.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
- [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference), úroveň A, ověřeno 2026-12-27
