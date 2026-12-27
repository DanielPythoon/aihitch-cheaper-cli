---
id: cc-tools-disable-claudeai-connectors
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Na programování nestahuj konektory z claude.ai"
---
# Na programování nestahuj konektory z claude.ai

**Co to řeší**: Do session s kódem se s tebou svezou nástroje pro poštu, kalendář nebo disk.

**Stručně**: disableClaudeAiConnectors: true nepustí do Claude Code konektory z účtu claude.ai.

**Proč to funguje**: Hodnota true v kterémkoli souboru s nastavením platí; serverů předaných přes --mcp-config se to netýká. ENABLE_CLAUDEAI_MCP_SERVERS=false udělá totéž pro jednu session.

**Postup**

1. Nastav to v projektovém nastavení repozitářů s kódem.
2. Když některé konektory potřebuješ, blokuj jednotlivé přes deniedMcpServers.

```text
{
  "disableClaudeAiConnectors": true
}
```

**Co tě to stojí**: Claude už z těchto zdrojů nemůže číst.

**Jak ověřit, že to funguje**: Spusť /mcp a /context a potvrď, že konektory zmizely.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), úroveň A, ověřeno 2026-12-27
- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), úroveň A, ověřeno 2026-12-27
