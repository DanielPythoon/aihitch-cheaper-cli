---
id: codex-tools-lazy-mcp
tool: codex-cli
category: tool-layer
evidence: VERIFIED
applies_from: ">=0.172.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nech volitelné stdio MCP servery na líném startu"
---
# Nech volitelné stdio MCP servery na líném startu

**Co to řeší**: Startování těžkých lokálních MCP serverů v každé krátké session plýtvá časem při spuštění, pamětí a režií objevování nástrojů.

**Stručně**: Od verze Codex 0.172.0 se volitelné stdio MCP servery s uloženým seznamem nástrojů spouštějí až při prvním použití.

**Proč to funguje**: Líná inicializace nechá volitelné servery spát, dokud prompt skutečně nevyvolá některý z jejich nástrojů.

**Postup**

1. Aktualizuj na Codex 0.172.0 nebo novější.
2. Nekritické stdio servery označ jako volitelné, ne povinné.
3. Zcela nepoužívané servery z obecných profilů stejně odstraň.

```text
codex --version
codex mcp list
```

**Co tě to stojí**: První skutečné volání nástroje zaplatí studený start daného serveru. Seznamy nástrojů v cache pořád ukazují jejich názvy v kontextu, dokud je neořežeš.

**Jak ověřit, že to funguje**: Spusť prompt, který nepotřebuje žádné MCP nástroje, a ověř, že volitelné stdio servery nenastartovaly.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex CLI releases](https://github.com/openai/codex/releases), úroveň A, ověřeno 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
