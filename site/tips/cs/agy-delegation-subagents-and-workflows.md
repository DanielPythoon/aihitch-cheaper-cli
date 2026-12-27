---
id: agy-delegation-subagents-and-workflows
tool: agy-cli
category: delegation
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Subagenty směruj na Flash a /swarm spouštěj vědomě"
---
# Subagenty směruj na Flash a /swarm spouštěj vědomě

**Co to řeší**: Výchozí subagenti s inherit a neomezené týmy /swarm při průchodu mnoha soubory rychle spálí pětihodinové kvóty.

**Stručně**: Read-only subagenty připni na tier flash se stručným výstupem a /swarm spouštěj jen na skutečně paralelní práci.

**Proč to funguje**: Subagenti (.agents/agents/*.md) mají úroveň modelu: inherit, flash nebo pro; Antigravity upozorňuje, že swarm může spotřebovat mnohem víc kvóty než jeden agent.

**Postup**

1. Pro prohledávání kódu jen pro čtení a rozvětvené úlohy dej v definici agenta model: flash; má-li být jen čtení vynucené, vyjmenuj povolené nástroje v tools.
2. Vyžaduj kompaktní strukturované výstupy (schéma nebo maximální počet odrážek) místo přepisů průběhu.
3. /swarm si nech na skutečně paralelní úpravy v pracovních prostorech share nebo branch.

```text
# .agents/agents/scout.md
---
name: scout
description: Read-only codebase search, returns paths and line numbers
model: flash
---
Return at most 10 findings with path:line.

# list agents
agy agent
```

**Co tě to stojí**: Úroveň flash může na neznámém kódu přehlédnout jemné významové souvislosti. Swarm násobí spotřebu kvóty, i když je každý worker levný. Workery swarmu běží na modelu konverzace, pokud neřekneš jinak, ne na modelu připnutém u subagentů.

**Jak ověřit, že to funguje**: Porovnej /usage před a po prohledávání se subagenty na Flash a u běhu, kde dědí model nadřazené session.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: Custom subagents](https://antigravity.google/docs/subagents), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Swarm](https://antigravity.google/docs/swarm), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-27
