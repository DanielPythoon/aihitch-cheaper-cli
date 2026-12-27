---
id: cc-context-compact-breakpoint
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Compact pouštěj v přirozeném předělu"
---
# Compact pouštěj v přirozeném předělu

**Co to řeší**: Nouzová kompakce těsně před limitem okna vytvoří hůř řízené shrnutí a sama spotřebuje tokeny.

**Stručně**: Compact spusť po dokončené fázi a řekni, co musí zůstat pro další krok.

**Proč to funguje**: Claude vytvoří shrnutí samostatným požadavkem kompatibilním s cache; cílené pokyny zlepšují, co se zachová.

**Postup**

1. Nejdřív dokonči ucelenou fázi.
2. Zaznamenej stav testů a nevyřešené otázky.
3. Spusť /compact s úzce zaměřeným pokynem, co zachovat.
4. Do CLAUDE.md dej trvalou sekci '# Compact instructions', aby každá kompakce zachovala stejné podstatné věci.
5. Když potřebuješ jen shrnutí ke čtení, použij /recap: připojí shrnutí a prefix v cache nechá netknutý.

```text
/compact Preserve modified files, test failures, architectural decisions, and the next three actions.

# In CLAUDE.md:
# Compact instructions
# When compacting, keep test output and code changes.
```

**Co tě to stojí**: Kompakce stojí tokeny. Stará session se studenou cache může vyžadovat znovu zpracovat celou historii. /recap kontext nezmenší, jen shrnuje.

**Jak ověřit, že to funguje**: Po kompakci nech Claude zopakovat omezení a porovnej je s předávkou.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Interactive mode commands](https://code.claude.com/docs/en/commands), úroveň A, ověřeno 2026-12-27
- [Prompt caching is everything](https://claude.com/blog/lessons-from-building-claude-code-prompt-caching-is-everything), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Interactive mode](https://code.claude.com/docs/en/interactive-mode), úroveň A, ověřeno 2026-12-27
