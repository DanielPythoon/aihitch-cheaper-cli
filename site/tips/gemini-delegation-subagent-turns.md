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
# Cap subagent turns or switch subagents off

**What it fixes**: A subagent keeps exploring and spends tokens you do not see in the main chat.

**In Czech**: Subagent drží hledání mimo hlavní historii, ale jeho smyčka má výchozích 30 kroků.

**Why it works**: agents.overrides.<name>.runConfig.maxTurns caps one subagent; experimental.enableAgents (default true) turns them off. --model does not change the model of subagents.

**Do this**

1. Set maxTurns for the investigator subagent.
2. Disable subagents for small fixed tasks.

```text
{
  "agents": { "overrides": { "codebase_investigator": { "runConfig": { "maxTurns": 10 } } } }
}
```

**What it costs you**: A capped subagent may return an incomplete answer; without subagents the main history grows.

**How to verify it worked**: Compare /stats model for the same task.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Gemini CLI subagents](https://geminicli.com/docs/core/subagents/), tier A, accessed 2026-12-28
- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), tier A, accessed 2026-12-28
