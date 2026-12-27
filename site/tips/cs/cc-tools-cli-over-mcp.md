---
id: cc-tools-cli-over-mcp
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Místo MCP serveru použij nainstalované CLI"
---
# Místo MCP serveru použij nainstalované CLI

**Co to řeší**: Připojení MCP serveru ke službě, která už má dobré CLI, přidává do každé session metadata za každý nástroj.

**Stručně**: gh, aws, gcloud nebo sentry-cli nepřidávají do kontextu žádný seznam nástrojů. MCP server pro stejnou službu ano.

**Proč to funguje**: Claude Code spouští CLI přes Bash, takže jedinou cenou v kontextu je příkaz a jeho (filtrovatelný) výstup. Oficiální průvodce náklady je označuje za úspornější na kontext než MCP servery.

**Postup**

1. Vypiš MCP servery přes /mcp.
2. Odstraň ty, jejichž služba má na stroji přihlášené CLI.
3. V CLAUDE.md řekni Claude, které CLI má použít (jeden řádek).

```text
claude mcp remove github
gh auth status
# CLAUDE.md: Use gh for GitHub work.
```

**Co tě to stojí**: Některé MCP servery nabízejí strukturovaná data nebo akce, které CLI nemá. Výstup CLI může být velký; filtruj ho.

**Jak ověřit, že to funguje**: Porovnej /context před odstraněním serveru a po něm a pak spusť jednu typickou úlohu, abys potvrdil, že CLI ji pokryje.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), úroveň A, ověřeno 2026-12-27
