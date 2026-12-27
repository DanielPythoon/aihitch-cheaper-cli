---
id: cc-tools-tool-search
tool: claude-code
category: tool-layer
evidence: REPORTED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Tool Search nech zapnutý"
---
# Tool Search nech zapnutý

**Co to řeší**: Vypnutí Tool Search vypadá jednodušeji, ale může do každého požadavku vložit velký katalog nástrojů.

**Stručně**: Odložené definice MCP tools jsou obvykle levnější než načíst všechna schémata předem.

**Proč to funguje**: Tool Search začíná se jmény a pokyny serverů a úplné definice načítá, až když jsou potřeba.

**Postup**

1. Nech ENABLE_TOOL_SEARCH na výchozím chování.
2. alwaysLoad použij jen pro malou a často používanou sadu.
3. Po připojení MCP serverů zkontroluj /context.

```text
unset ENABLE_TOOL_SEARCH
```

**Co tě to stojí**: Dynamicky objevený nástroj může přidat jeden vyhledávací krok.

**Jak ověřit, že to funguje**: Spusť jednotahovou pevně danou úlohu s výchozím chováním a s ENABLE_TOOL_SEARCH=false; porovnej kontext a cenu ve třech bězích.

**Doklad úspory**: změřená benchmarkem; Tři jednotahové běhy Haiku na variantu na Claude Code 2.1.237. Jde jen o přenos tokenů: dolarové mediány míchaly studenou a teplou cache a nejsou údajem o úspoře.

**Kontrola kvality**: úplná

**Zachycený antivzor**: ENABLE_TOOL_SEARCH=false načetlo všechny definice předem; medián přenosu kontextu se v zaznamenaných bězích víc než zdvojnásobil.

**Zdroje**

- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), úroveň A, ověřeno 2026-12-27
