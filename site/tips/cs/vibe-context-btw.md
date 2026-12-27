---
id: vibe-context-btw
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Vedlejší otázky polož přes /btw"
---
# Vedlejší otázky polož přes /btw

**Co to řeší**: Rychlé upřesnění zůstane v historii a platí se v každém dalším tahu.

**Stručně**: /btw odpoví na otázku ke konverzaci ve vlastním vlákně, nepřidá ji do hlavní historie.

**Proč to funguje**: Příkaz otevře pro vedlejší otázku samostatné vlákno.

**Postup**

1. /btw používej na vysvětlení, která si agent nemusí pamatovat.
2. Když má odpověď ovlivnit práci, ptej se v hlavním vlákně.

```text
/btw why did you choose this approach?
```

**Co tě to stojí**: Samotná vedlejší otázka pořád stojí tokeny.

**Jak ověřit, že to funguje**: Zkontroluj /context před vedlejší otázkou a po ní.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), úroveň A, ověřeno 2026-12-27
