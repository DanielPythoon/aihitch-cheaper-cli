---
id: cc-workflow-plan-complex
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Plánuj jen tam, kde plán brání předělávání"
---
# Plánuj jen tam, kde plán brání předělávání

**Co to řeší**: Zvykové předávání od plánu k provedení u triviálních úloh zdvojuje čtení i kontext.

**Stručně**: Samostatný plán se vyplatí u nejasné práce s mnoha vazbami, ne u každé one-file změny.

**Proč to funguje**: Plánování stojí tokeny, ale může zabránit opakování implementace, když jsou omezení opravdu nejasná.

**Postup**

1. Plánuj migrace, změny architektury a riskantní úpravy napříč soubory.
2. Ohraničené a zřejmé změny prováděj rovnou.
3. Měř celkový počet pokusů do přijatého výsledku.

```text
Before editing, list only unresolved decisions and high-risk dependencies. If none exist, implement directly.
```

**Co tě to stojí**: Vynechané plánování u silně provázané práce může způsobit mnohem dražší předělávky.

**Jak ověřit, že to funguje**: Na reprezentativní sadě úloh porovnej cenu přijatého výsledku a míru předělávek.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
