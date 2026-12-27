---
id: cc-cache-serial-warmup
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před paralelním fan-outem nejdřív zahřej společný context"
---
# Před paralelním fan-outem nejdřív zahřej společný context

**Co to řeší**: Když spustíš mnoho stejných workerů najednou, můžeš několikrát zaplatit příplatek za zápis do cache.

**Stručně**: Paralelní cold requesty nemohou sdílet cache entry, která ještě nevznikla.

**Proč to funguje**: Cache Anthropicu je pro další požadavky dostupná až poté, co začne první odpověď.

**Postup**

1. Nejdřív pošli jeden reprezentativní požadavek.
2. Počkej, až jeho odpověď začne nebo skončí.
3. Teprve potom rozděl do paralelních větví jen skutečně nezávislé úlohy.

```text
# Warm one request first; then launch the bounded worker batch.
```

**Co tě to stojí**: Zahřátí předem přidá zpoždění před rozvětvením.

**Jak ověřit, že to funguje**: Porovnej cache_creation_input_tokens u studené souběžné dávky a u dávky zahřáté jedním požadavkem předem.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), úroveň A, ověřeno 2026-12-27
