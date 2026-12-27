---
id: cc-tools-builtin-subset
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Omez vestavěné nástroje v úzkých úlohách"
---
# Omez vestavěné nástroje v úzkých úlohách

**Co to řeší**: I s prázdným MCP nabízí úplná sada vestavěných nástrojů Edit, Bash nebo WebFetch, když úloha potřebuje jen Read a Grep.

**Stručně**: --tools a --disallowedTools odeberou nepotřebná schémata vestavěných nástrojů a brání zbytečným odbočkám.

**Proč to funguje**: Předání --tools "Read,Grep,Glob" nebo "" omezí, které vestavěné nástroje jsou k dispozici. Nástroje MCP neomezuje.

**Postup**

1. Pro čisté hledání v kódu nebo audit předej --tools "Read,Grep,Glob".
2. Pro čisté transformace textu použij --tools "".
3. Když nejsou potřeba nástroje MCP, přidej --disallowedTools "mcp__*" a --strict-mcp-config a prompt nech hned za -p, protože seznamové přepínače jako --mcp-config seberou i slova za sebou.

```text
claude -p 'Locate auth entry point' --tools "Read,Grep,Glob" --disallowedTools "mcp__*" --strict-mcp-config --mcp-config '{"mcpServers":{}}'
```

**Co tě to stojí**: Bez Bash nebo Edit nemůže model v daném běhu spouštět testy ani provádět opravy.

**Jak ověřit, že to funguje**: V --output-format stream-json zkontroluj seznam nástrojů v události init a potvrď, že se načetly jen požadované.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference), úroveň A, ověřeno 2026-12-27
