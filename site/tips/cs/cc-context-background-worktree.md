---
id: cc-context-background-worktree
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vedlejší úkoly odděl pomocí --bg a --worktree"
---
# Vedlejší úkoly odděl pomocí --bg a --worktree

**Co to řeší**: Míchání dvou nesouvisejících úprav nebo dlouhých buildů v jednom chatu vynutí brzkou kompakci a opakované čtení souborů.

**Stručně**: Dlouhé nebo souběžné úkoly spusť v izolovaných background sessions a git worktree místo zahlcení hlavního okna.

**Proč to funguje**: claude -w <name> --bg vytvoří izolovaný git worktree a session na pozadí, kterou spravuješ přes claude attach, logs, stop a rm.

**Postup**

1. Hlavní interaktivní vlákno drž u jednoho cíle.
2. Paralelní nezávislé úlohy spouštěj přes -w <name> --bg.
3. Dokončené sessions ukliď příkazem claude rm <id>. claude purge maže přepisy a historii projektu, takže ho použij jen k tomu a nejdřív si výsledek zobraz přes --dry-run.

```text
claude -w fix-tests --bg 'Fix failing API tests and report summary'
```

**Co tě to stojí**: Každý worktree na pozadí začíná s vlastním studeným kontextovým oknem. Když staré worktrees neodstraníš, roste obsazené místo na disku.

**Jak ověřit, že to funguje**: Sleduj je přes claude agents a claude logs <id>, aniž bys sahal na kontext aktivní interaktivní session.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code agent view](https://code.claude.com/docs/en/agent-view), úroveň A, ověřeno 2026-12-27
- [Claude Code worktrees](https://code.claude.com/docs/en/worktrees), úroveň A, ověřeno 2026-12-27
- [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference), úroveň A, ověřeno 2026-12-27
