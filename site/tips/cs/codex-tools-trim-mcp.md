---
id: codex-tools-trim-mcp
tool: codex-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž MCP sadu Codexu specifickou pro úkol"
---
# Drž MCP sadu Codexu specifickou pro úkol

**Co to řeší**: Globální integrace zdražují práci s lokálním kódem a mohou svádět ke zbytečným externím voláním.

**Stručně**: Každý připojený server rozšiřuje výběr tools a může přidávat instrukce dřív, než je potřeba.

**Proč to funguje**: Ceníkové pokyny Codexu výslovně doporučují méně MCP serverů, aby limity vydržely déle.

**Postup**

1. Sepiš nakonfigurované servery.
2. Ponech jen ty, které daný postup nebo profil potřebuje.
3. Měř se stejnými prompty a zdokumentovanou dostupností nástrojů.

```text
# ~/.codex/fast.config.toml
# SERVER_NAME: a server already defined in config.toml
[mcp_servers.SERVER_NAME]
enabled = false

# launch
codex --profile fast
```

**Co tě to stojí**: Odstranění serveru může práci přesunout do ručních kroků.

**Jak ověřit, že to funguje**: Na začátku session zkontroluj zapnuté nástroje a ujisti se, že potřebné postupy dál fungují.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
