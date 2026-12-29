---
id: gemini-delegation-subagent-turns
tool: gemini-cli
category: delegation
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Omez kroky subagentů, nebo je vypni"
---
# Omez kroky subagentů, nebo je vypni

**Co to řeší**: Subagent pořád zkoumá a pálí tokeny, které v hlavním chatu nevidíš.

**Stručně**: Subagent drží hledání mimo hlavní historii, ale jeho smyčka má výchozích 30 kroků.

**Proč to funguje**: agents.overrides.<name>.runConfig.maxTurns omezí jednoho subagenta; experimental.enableAgents (výchozí true) je vypne. --model model subagentů nemění.

**Postup**

1. Nastav maxTurns průzkumnému subagentovi.
2. Na malé jasné úkoly subagenty vypni.

```text
{
  "agents": { "overrides": { "codebase_investigator": { "runConfig": { "maxTurns": 10 } } } }
}
```

**Co tě to stojí**: Omezený subagent může vrátit neúplnou odpověď; bez subagentů roste hlavní historie.

**Jak ověřit, že to funguje**: Porovnej /stats model u stejného úkolu.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Gemini CLI subagents](https://geminicli.com/docs/core/subagents/), úroveň A, ověřeno 2026-12-28
- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), úroveň A, ověřeno 2026-12-28
