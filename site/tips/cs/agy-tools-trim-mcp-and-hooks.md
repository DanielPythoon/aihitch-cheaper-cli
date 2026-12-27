---
id: agy-tools-trim-mcp-and-hooks
tool: agy-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Vypni nevyužité MCP servery a kontroly přesuň do hooks.json"
---
# Vypni nevyužité MCP servery a kontroly přesuň do hooks.json

**Co to řeší**: Nepoužívané MCP servery přidávají své nástroje do každé session a žádat LLM o opakované kontroly lintem spaluje tahy agenta.

**Stručně**: Nepotřebné MCP servery vypni přes agy mcp disable (platí globálně) a deterministické kontroly přesuň do .agents/hooks.json místo dalších kol agenta.

**Proč to funguje**: agy mcp disable vypne server v globálním ~/.gemini/config/mcp_config.json, tedy ve všech projektech. Nástroje MCP se ve výchozím stavu načítají líně: v promptu jsou jen jejich názvy, ne celá schémata, pokud nástroj není eager. Obsluhy PostToolUse a PreToolUse v .agents/hooks.json spouštějí shellové skripty deterministicky a selhaný hook se ignoruje.

**Postup**

1. Vypiš nakonfigurované servery přes agy mcp list a vypni ty, které nepotřebuješ; platí to pro všechny projekty, takže je znovu zapneš přes agy mcp enable. Servery jen pro jeden repozitář drž v .agents/mcp_config.json.
2. Rychlé lintery, formátovače nebo ochranu příkazů dej do .agents/hooks.json. Ochrana musí skončit s kódem 0 a vypsat rozhodnutí deny; pád ani timeout nic nezablokuje.
3. Timeouty hooků drž krátké (např. 10s), aby smyčky s nástroji zůstaly svižné.

```text
agy mcp list
agy mcp disable <unused-server>
# disable is global; turn it back on with:
agy mcp enable <unused-server>
```

**Co tě to stojí**: Hooky spouštějí lokální shellové skripty automaticky; v naklonovaných repozitářích nejdřív zkontroluj .agents/hooks.json.

**Jak ověřit, že to funguje**: Ve /mcp potvrď, že je server vypnutý, a ověř, že hooky běží v PostToolUse.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: MCP](https://antigravity.google/docs/mcp), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Hooks](https://antigravity.google/docs/hooks), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
