---
id: vibe-tools-trim-mcp-connectors
tool: mistral-vibe
category: tool-layer
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni nepoužívané konektory a MCP nástroje"
---
# Vypni nepoužívané konektory a MCP nástroje

**Co to řeší**: Připravené konektory jsou ve výchozím stavu zapnuté a rozšiřují sadu nástrojů.

**Stručně**: enable_connectors = false vypne konektory Mistralu. disabled a disabled_tools skryjí server nebo jednotlivý nástroj.

**Proč to funguje**: S providerem Mistral a klíčem se konektory objevují automaticky. Nástroje MCP se hledají přes tool search, takže jména stojí méně než plné definice, ale nepoužívané servery pořád přidávají riziko a šum.

**Postup**

1. Pro lokální práci s kódem konektory vypni.
2. Vypni nepoužívané MCP servery nebo jejich nástroje.
3. Serverům, které ponecháš, přidej krátký prompt.

```text
enable_connectors = false

[[mcp_servers]]
name = "tracker"
transport = "http"
url = "https://mcp.example.com"
disabled_tools = ["delete_issue"]
```

**Co tě to stojí**: Na to, co vypneš, agent nedosáhne.

**Jak ověřit, že to funguje**: Spusť /mcp a zkontroluj, které servery a nástroje jsou aktivní.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
