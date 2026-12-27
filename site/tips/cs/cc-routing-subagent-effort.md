---
id: cc-routing-subagent-effort
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.238 (variable needs 2.1.316+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž effort u jednoduchého subagenta"
---
# Sniž effort u jednoduchého subagenta

**Co to řeší**: I levný model může na mechanické vyhledávání spotřebovat zbytečné tokeny na uvažování.

**Stručně**: Aktuální frontmatter agenta umí vlastní effort nezávislý na hlavní session.

**Proč to funguje**: Pole effort ve frontmatteru omezuje uvažování daného agenta a nemění každý tah session. CLAUDE_CODE_SUBAGENT_EFFORT (2.1.316+) nastaví úroveň subagentům, když ji nic jiného neurčuje; přednost před ní má pole ve frontmatteru, effort u konkrétního volání i CLAUDE_CODE_EFFORT_LEVEL a neplatí pro forky ani teammates. Na jiném modelu, než běží hlavní konverzace, se effort session neuplatní.

**Postup**

1. Deterministickým vyhledávacím agentům přidej effort: low.
2. Na diagnostiku a architekturu nech medium nebo vyšší.
3. Agentům bez pole effort nastav výchozí hodnotu přes CLAUDE_CODE_SUBAGENT_EFFORT (2.1.316+).
4. Správnost vyhodnoť na reprezentativních úlohách z repozitáře.

```text
---
name: locator
description: Finds symbols and files only
tools: Read, Grep, Glob
model: haiku
effort: low
---
```

**Co tě to stojí**: Nízký effort může hledání ukončit předčasně.

**Jak ověřit, že to funguje**: Porovnej výstupní tokeny (a output_tokens_details.thinking_tokens tam, kde ho API hlásí) a správnost aspoň ve třech pevně daných bězích.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
- [Claude Code CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
