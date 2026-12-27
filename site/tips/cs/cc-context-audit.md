---
id: cc-context-audit
tool: claude-code
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: seed
title_cs: "Nejdřív změř obsah contextu"
---
# Nejdřív změř obsah contextu

**Co to řeší**: Obecné rady na úsporu tokenů míří na špatnou vrstvu, když je skutečnou příčinou jedno velké schéma MCP nebo importovaný soubor s pokyny.

**Stručně**: /context ukáže, jestli okno spotřebovávají instrukce, tools, soubory, nebo historie.

**Proč to funguje**: Inspektor kontextu ukazuje skutečné aktuální složení, ne odhadovanou příčinu.

**Postup**

1. Na začátku session spusť /context.
2. Zopakuj to po načtení nástrojů a před kompakcí.
3. Měň jen největší kategorii, které se dá vyhnout.

```text
/context
```

**Co tě to stojí**: Snímek kontext diagnostikuje, ale nezmenšuje; výklad největší kategorie pořád vyžaduje úsudek podle úlohy.

**Jak ověřit, že to funguje**: Zachyť stav kontextu před a po a potvrď, že se zamýšlená kategorie zmenšila.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
