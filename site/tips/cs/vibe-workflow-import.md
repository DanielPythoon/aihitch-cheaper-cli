---
id: vibe-workflow-import
tool: mistral-vibe
category: workflow
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastavení z Claude Code nebo Codexu přenes přes /vibe:import"
---
# Nastavení z Claude Code nebo Codexu přenes přes /vibe:import

**Co to řeší**: Při ručním přepisování pravidel se ztratí ta, která držela nízkou spotřebu tokenů.

**Stručně**: Vestavěný skill převede instrukce, skilly, subagenty, příkazy, hooky a MCP servery z jiných CLI.

**Proč to funguje**: Skill projde složky druhého nástroje, navrhne převod a zapíše, co schválíš.

**Postup**

1. Spusť ho v projektu.
2. Schval jen to, co projekt potřebuje: všechno importované přibude do promptu.

```text
/vibe:import
```

**Co tě to stojí**: Samotný import je úloha pro model a stojí tokeny.

**Jak ověřit, že to funguje**: Spusť novou session a porovnej /context s prázdným nastavením.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 import skill](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/import/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
