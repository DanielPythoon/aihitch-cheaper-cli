---
id: cc-tools-trim-mcp
tool: claude-code
category: tool-layer
evidence: REPORTED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Odpoj MCP servery, které úkol nepotřebuje"
---
# Odpoj MCP servery, které úkol nepotřebuje

**Co to řeší**: Globální katalog nástrojů zdražuje i práci jen s repozitářem a zvyšuje nejednoznačnost při výběru nástroje.

**Stručně**: I odložené servery přidávají názvy a instrukce; always-loaded definice ještě víc.

**Proč to funguje**: Striktní prázdná konfigurace MCP odstraní pro kontrolovaný běh metadata externích serverů.

**Postup**

1. Spusť /mcp a najdi servery, které pro danou úlohu nepoužíváš.
2. Vypni je v co nejužším rozsahu.
3. Pro ty zbylé nech Tool Search zapnutý.

```text
claude -p 'YOUR FIXED TASK' --strict-mcp-config --mcp-config '{"mcpServers":{}}' --output-format json
```

**Co tě to stojí**: Nedostupné integrace mohou vynutit ruční práci nebo úlohu úplně znemožnit.

**Jak ověřit, že to funguje**: Porovnej /context a tři pevně dané běhy s JSON výstupem; pak vrať každý server potřebný pro správný výsledek.

**Doklad úspory**: změřená benchmarkem; Tři jednotahové běhy Haiku, výchozí lokální nastavení MCP proti striktní prázdné konfiguraci. Rozdíl v dolarech dělal hlavně stav cache (mezi teplými běhy asi 3 %), proto se uvádí jen přenos tokenů.

**Kontrola kvality**: úplná

**Zdroje**

- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), úroveň A, ověřeno 2026-12-27
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), úroveň A, ověřeno 2026-12-27
