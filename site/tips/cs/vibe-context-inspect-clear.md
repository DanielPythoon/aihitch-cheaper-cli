---
id: vibe-context-inspect-clear
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Nejdřív /context, pak /compact nebo /clear"
---
# Nejdřív /context, pak /compact nebo /clear

**Co to řeší**: Stará nesouvisející historie se čte znovu v každém tahu.

**Stručně**: /context ukáže, co plní okno. Po fázi /compact, mezi nesouvisejícími úkoly /clear.

**Proč to funguje**: /compact nahradí historii shrnutím v téže session; /clear začne novou konverzaci, která se znovu řídí aktuální konfigurací.

**Postup**

1. Než se rozhodneš, spusť /context.
2. Otevřená rozhodnutí zapiš do souboru s předávkou.
3. Pro novou úlohu použij /clear, uvnitř jedné /compact.

```text
/context
/compact
/clear
```

**Co tě to stojí**: Po /clear se nezapsaná rozhodnutí ztratí.

**Jak ověřit, že to funguje**: Porovnej ukazatel /context před a po.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
