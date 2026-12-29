---
id: gemini-tools-limit-mcp-output
tool: gemini-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Povol jen používané MCP nástroje a omez výstup"
---
# Povol jen používané MCP nástroje a omez výstup

**Co to řeší**: Server nabízí desítky nástrojů a upovídaný příkaz zaplaví kontext.

**Stručně**: includeTools je seznam povolených nástrojů serveru; tools.truncateToolOutputThreshold omezí dlouhé výstupy.

**Proč to funguje**: Ze serveru jsou dostupné jen nástroje uvedené v includeTools. gemini mcp disable vypne celý server.

**Postup**

1. Vypiš servery přes gemini mcp list.
2. Doplň includeTools nebo server vypni.
3. U upovídaných projektů sniž práh ořezu.

```text
{
  "mcpServers": {
    "myserver": { "command": "my-mcp-server", "includeTools": ["search"] }
  },
  "tools": { "truncateToolOutputThreshold": 20000 }
}
```

**Co tě to stojí**: Ořez může schovat samotnou chybu; hodnota je příklad.

**Jak ověřit, že to funguje**: /mcp desc vypíše jen povolené nástroje.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), úroveň A, ověřeno 2026-12-28
