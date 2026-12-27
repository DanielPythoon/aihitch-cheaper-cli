---
id: cc-delegation-isolate-verbose
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Ukecaný research izoluj v subagentovi"
---
# Ukecaný research izoluj v subagentovi

**Co to řeší**: Dlouhé průzkumné čtení zanáší implementační konverzaci, i když se většina kandidátů zahodí.

**Stručně**: Do parent contextu vrať kompaktní balíček důkazů, ne celou stopu hledání.

**Proč to funguje**: Subagenti mají oddělená kontextová okna a nadřazenému posílají zpět výsledek.

**Postup**

1. Dej workerovi jednu ohraničenou výzkumnou otázku.
2. Vyžaduj cesty, čísla řádků a míru nejistoty.
3. Ať vrací krátké zjištění, ne přepis průběhu.

```text
Search read-only. Return at most 10 evidence bullets with path:line citations, uncertainty, and one recommendation.
```

**Co tě to stojí**: Worker za svůj kontext pořád platí. Příliš zhuštěná předávka může skrýt protidůkazy.

**Jak ověřit, že to funguje**: Zkontroluj /context nadřazené session a ověř, že doklady stačí k zopakování závěru.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
