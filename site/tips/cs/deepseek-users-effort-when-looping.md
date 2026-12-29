---
id: deepseek-users-effort-when-looping
tool: deepseek
category: reasoning-budget
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Když se úkol na low zacyklí, zvedni effort"
---
# Když se úkol na low zacyklí, zvedni effort

**Co to řeší**: Opakované neúspěšné pokusy stojí víc než jeden pokus s větším uvažováním.

**Stručně**: Od uživatelů: nízký effort není vždy levnější, když opakovaně selhává.

**Proč to funguje**: Uživatel Hacker News píše, že některé úkoly na low opakovaně selhávají a na medium projdou napoprvé a že low se umí zacyklit. DeepSeek dokumentuje úrovně low, high a max, takže si ověř, jak mapuje jiné názvy.

**Postup**

1. Rutinní práci začni na low.
2. Po dvou neúspěšných pokusech zastav a effort zvedni.
3. Začni čistou session s tím, co už víš.

```text
export CLAUDE_CODE_EFFORT_LEVEL=high
```

**Co tě to stojí**: Vyšší effort spotřebuje v každém požadavku víc výstupních tokenů.

**Jak ověřit, že to funguje**: Stejný úkol projde testem na jeden pokus.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Hacker News: DeepSeek V4.1 Flash for coding](https://news.ycombinator.com/item?id=51021542), úroveň B, ověřeno 2026-12-28
- [DeepSeek API docs: Thinking mode](https://api-docs.deepseek.com/guides/thinking_mode), úroveň A, ověřeno 2026-12-28
