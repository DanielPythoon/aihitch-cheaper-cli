---
id: cc-delegation-spawn-depth
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.219+ (default 3)"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni zanořené subagenty"
---
# Vypni zanořené subagenty

**Co to řeší**: Každá vrstva násobí počet kontextů a ty nejhlubší jsou špatně vidět.

**Stručně**: CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH je výchozí 3 vrstvy. Hodnota 1 subagentům zakáže spouštět další.

**Proč to funguje**: Proměnná určuje, kolik vrstev subagentů je povoleno pod hlavní konverzací. Dá se upravit, ale ne odstranit.

**Postup**

1. Pro běžnou práci nastav 1.
2. Zvyš ji jen pro orchestraci, kterou jsi navrhl a změřil.

```text
export CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1
```

**Co tě to stojí**: Postupy, které spoléhají na vnořené delegování, přestanou fungovat.

**Jak ověřit, že to funguje**: Požádej subagenta, aby delegoval dál, a potvrď, že nemůže.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
