---
id: agy-tools-trim-mcp-and-hooks
tool: agy-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni nevyužité MCP servery a kontroly přesuň do hooks.json"
---
# Vypni nevyužité MCP servery a kontroly přesuň do hooks.json

**Co to řeší**: Každé aktivní schéma MCP ukrajuje z rozpočtu na úpravy a žádat LLM o opakované kontroly lintem spaluje tahy agenta.

**Stručně**: Odpoj nepotřebné MCP servery přes agy mcp disable a deterministické kontroly přesuň do .agents/hooks.json místo dalších kol agenta.

**Proč to funguje**: agy mcp disable utiší nepoužívané servery; obsluhy PostToolUse a PreToolUse v .agents/hooks.json spouštějí shellové skripty deterministicky.

**Postup**

1. Vypiš nakonfigurované servery přes agy mcp list a vypni ty, které v tomto repozitáři nepoužíváš.
2. Rychlé lintery, formátovače nebo ochranu příkazů dej do .agents/hooks.json.
3. Timeouty hooků drž krátké (např. 10s), aby smyčky s nástroji zůstaly svižné.

```text
agy mcp list
agy mcp disable <unused-server>
```

**Co tě to stojí**: Hooky spouštějí lokální shellové skripty automaticky; v naklonovaných repozitářích nejdřív zkontroluj .agents/hooks.json.

**Jak ověřit, že to funguje**: V /context potvrď, že schémata odstraněných MCP nástrojů zmizela, a ověř, že hooky běží v PostToolUse.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: MCP](https://antigravity.google/docs/mcp), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Hooks](https://antigravity.google/docs/hooks), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
