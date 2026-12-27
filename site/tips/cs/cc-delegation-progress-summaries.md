---
id: cc-delegation-progress-summaries
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.318+"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni průběžné souhrny subagentů"
---
# Vypni průběžné souhrny subagentů

**Co to řeší**: Sessions s mnoha subagenty posílají spoustu malých požadavků na pozadí, které na úloze nic neudělají.

**Stručně**: CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES=1 zastaví požadavky navíc, které píšou popisky běžících subagentů.

**Proč to funguje**: Shrnutí průběhu jsou samostatné požadavky na API s query_source agent_summary; subagenti běží i bez nich.

**Postup**

1. Exportuj proměnnou.
2. Shrnutí ponech, pokud se na ně spoléháš při sledování dlouho běžících agentů.

```text
export CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES=1
```

**Co tě to stojí**: Indikátor běhu už neříká, co který subagent dělá.

**Jak ověřit, že to funguje**: Se zapnutým OpenTelemetry potvrď, že neexistují žádné požadavky na API s query_source agent_summary.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Vyřešené rozpory**

- Jedno uživatelské hlášení naměřilo, že shrnutí tvořila 22,7 % požadavků v jedné session s mnoha subagenty na 2.1.233; tady ten údaj nebyl zopakován.

**Zdroje**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
- [Agent summary request share report](https://github.com/anthropics/claude-code/issues/86879), úroveň B, ověřeno 2026-12-27
