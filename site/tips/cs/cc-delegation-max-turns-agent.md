---
id: cc-delegation-max-turns-agent
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.246+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Subagentům dej maxTurns a otestuj ho"
---
# Subagentům dej maxTurns a otestuj ho

**Co to řeší**: Vyhledávací agent může hledat ještě dlouho poté, co má odpověď.

**Stručně**: maxTurns ve frontmatter agenta subagenta zastaví a jeho výstup označí jako částečný.

**Proč to funguje**: Po dosažení limitu Claude Code vrátí výstup označený jako částečný a agenta může obnovit. Neznámé názvy polí se ignorují bez chyby, takže na pravopisu záleží.

**Postup**

1. Úzce zaměřeným agentům přidej maxTurns.
2. Spusť zkušební úlohu, která potřebuje víc tahů, a potvrď, že se zastaví.

```text
---
name: locator
description: Finds files and symbols only
tools: Read, Grep, Glob
maxTurns: 8
---
```

**Co tě to stojí**: Obnovení zastaveného agenta může stát víc než ho nechat doběhnout.

**Jak ověřit, že to funguje**: Dej agentovi úlohu, která potřebuje víc tahů, a zkontroluj označení částečného výsledku.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Vyřešené rozpory**

- Jedno uživatelské hlášení tvrdilo, že maxTurns se na 2.1.214 nerespektoval; hlášení je uzavřené. Vyzkoušej to na své verzi.

**Zdroje**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
- [Subagent maxTurns report](https://github.com/anthropics/claude-code/issues/79303), úroveň B, ověřeno 2026-12-27
