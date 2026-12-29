---
id: grok-tools-compat-mcp
tool: grok-cli
category: tool-layer
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni MCP servery, které Grok přebírá z jiných nástrojů"
---
# Vypni MCP servery, které Grok přebírá z jiných nástrojů

**Co to řeší**: Servery nastavené pro jiného agenta se mohou objevit v session Groku a přidávat definice nástrojů, které tam nikdy nepoužiješ.

**Stručně**: Grok načítá MCP servery i z konfigurací Claude, Cursoru a .mcp.json.

**Proč to funguje**: Vedle config.toml Grok slučuje ~/.claude.json, .cursor/mcp.json a projektový .mcp.json. [compat.claude] mcps = false nebo [compat.cursor] mcps = false import vypne. grok inspect ukáže u každého serveru původ.

**Postup**

1. Spusť grok inspect a přečti si původ každého serveru.
2. Vypni import, který nepotřebuješ.
3. Přes grok mcp add přidej jen servery, které projekt používá.

```text
# ~/.grok/config.toml
[compat.claude]
mcps = false
[compat.cursor]
mcps = false
```

**Co tě to stojí**: Nástroje, na které spoléháš, zmizí, dokud je nepřidáš do config.toml.

**Jak ověřit, že to funguje**: grok inspect už servery z vypnutých zdrojů nevypisuje.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: MCP servers](https://docs.grok.com/build/features/mcp-servers), úroveň A, ověřeno 2026-12-28
