---
id: vibe-instructions-per-folder-agents
tool: mistral-vibe
category: instruction-layer
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 15 min
savings: unquantified
risk: low
origin: new
title_cs: "AGENTS.md rozděl po složkách"
---
# AGENTS.md rozděl po složkách

**Co to řeší**: Jeden velký kořenový soubor se platí v každém tahu, i když se většina pravidel týká jednoho balíčku.

**Stručně**: Soubory v podsložkách se načtou až při čtení souboru pod nimi. Kořenový a ~/.vibe/AGENTS.md se načtou na začátku.

**Proč to funguje**: Vibe vkládá soubory AGENTS.md ležící mezi čteným souborem a kořenem projektu; jedno čtení jich přinese nejvýš 1 MiB.

**Postup**

1. Sdílená fakta nech v kořenovém souboru.
2. Pravidla balíčku přesuň k balíčku.
3. Odstraň duplicity.

```text
AGENTS.md
packages/api/AGENTS.md
packages/web/AGENTS.md
```

**Co tě to stojí**: Pravidlo v podsložce není známé, dokud se tam nepřečte nějaký soubor.

**Jak ověřit, že to funguje**: Porovnej /context na začátku session a po přečtení souboru v jednom balíčku.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
