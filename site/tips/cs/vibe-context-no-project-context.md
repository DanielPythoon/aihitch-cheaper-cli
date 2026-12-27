---
id: vibe-context-no-project-context
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: medium
origin: new
title_cs: "U jednorázových dotazů vynech kontext projektu"
---
# U jednorázových dotazů vynech kontext projektu

**Co to řeší**: Obecná otázka s sebou nese podrobnosti o repozitáři, které nevyužije.

**Stručně**: include_project_context = false vynechá ze systémového promptu kontext projektu i tvoje soubory AGENTS.md.

**Proč to funguje**: Klíč určuje, jestli se do systémového promptu skládá kontext projektu a uživatelský i projektový AGENTS.md.

**Postup**

1. Přes proměnnou prostředí ho použij jen u jednorázových dotazů, které tvoje pravidla nepotřebují.
2. Pro práci s kódem ho nech zapnutý.

```text
VIBE_INCLUDE_PROJECT_CONTEXT=false vibe -p 'explain this error message: ...'
```

**Co tě to stojí**: Model už neví, ve kterém repozitáři je. Tvoje pravidla z AGENTS.md, i bezpečnostní, pro takový běh neplatí.

**Jak ověřit, že to funguje**: Porovnej vstupní tokeny v export.json u dvou stejných běhů.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), úroveň A, ověřeno 2026-12-27
