---
id: copilot-tools-trim-mcp
tool: copilot-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nepotřebné MCP servery vypni ještě před session"
---
# Nepotřebné MCP servery vypni ještě před session

**Co to řeší**: Kódovací úkol s sebou nese nástroje serverů, které nikdy nezavolá.

**Stručně**: Definice nástrojů zvětšují kontext každého požadavku, i u vestavěného GitHub MCP serveru.

**Proč to funguje**: --disable-mcp-server vypne jeden server a --disable-builtin-mcps vestavěné pro daný běh. /mcp disable to udělá uvnitř session, ale změna nástrojů v průběhu zneplatní cache.

**Postup**

1. Vypiš servery přes /mcp list.
2. Rutinní práci spouštěj s vypnutými vestavěnými servery.
3. Server zapni jen pro úkol, který ho potřebuje.

```text
copilot --disable-builtin-mcps
copilot --disable-mcp-server=SERVER-NAME
```

**Co tě to stojí**: Co vypneš, agent neumí, třeba práci s issues na GitHubu.

**Jak ověřit, že to funguje**: Porovnej řádek MCP Tools v /context.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), úroveň A, ověřeno 2026-12-28
- [Optimizing your AI usage in GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage), úroveň A, ověřeno 2026-12-28
