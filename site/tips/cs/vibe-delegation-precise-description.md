---
id: vibe-delegation-precise-description
tool: mistral-vibe
category: delegation
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Popisy subagentů piš krátce a přesně"
---
# Popisy subagentů piš krátce a přesně

**Co to řeší**: Vágní nebo ořezaný popis způsobí, že model deleguje špatnou práci, nebo nedeleguje vůbec.

**Stručně**: Systémový prompt vypíše nejvýš 30 subagentů a každý popis ořízne na 200 znaků.

**Proč to funguje**: Na začátku session model vidí jméno a popis explore a každého vlastního subagenta; zbytek je dostupný jen přes agents.list_configs.

**Postup**

1. V první větě uveď, kdy agenta použít.
2. Napiš, co vrací.
3. Popis drž pod 200 znaky a odstraň agenty, které nepoužíváš.

```text
description = "Use to locate files or symbols. Searches with rg and returns path:line only, no file dumps."
```

**Co tě to stojí**: Změny se projeví až v nové session.

**Jak ověřit, že to funguje**: Spusť novou session, zadej odpovídající úlohu a zkontroluj, že se spustil správný subagent.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
