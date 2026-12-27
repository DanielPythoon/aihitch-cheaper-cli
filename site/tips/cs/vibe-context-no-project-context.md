---
id: vibe-context-no-project-context
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "U jednorázových dotazů vynech kontext projektu"
---
# U jednorázových dotazů vynech kontext projektu

**Co to řeší**: Obecná otázka s sebou nese podrobnosti o repozitáři, které nevyužije.

**Stručně**: include_project_context = false vynechá ze systémového promptu informace o gitu a pracovní složce.

**Proč to funguje**: Klíč určuje, jestli se do systémového promptu skládá kontext projektu.

**Postup**

1. Pro jednorázové běhy ho použij přes proměnnou prostředí.
2. Pro práci s kódem ho nech zapnutý.

```text
VIBE_INCLUDE_PROJECT_CONTEXT=false vibe -p 'explain this error message: ...'
```

**Co tě to stojí**: Model už neví, ve kterém repozitáři je.

**Jak ověřit, že to funguje**: Porovnej vstupní tokeny v export.json u dvou stejných běhů.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
