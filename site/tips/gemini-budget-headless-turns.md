---
id: gemini-budget-headless-turns
tool: gemini-cli
category: cost-guardrails
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Neinteraktivním během dej limit kroků"
---
# Put a turn limit on headless runs

**What it fixes**: maxSessionTurns is unlimited by default, so a script can loop.

**In Czech**: model.maxSessionTurns zastaví zacyklený běh; JSON výstup obsahuje statistiky tokenů.

**Why it works**: Exceeding the limit ends a headless run with exit code 53. --approval-mode plan keeps the run read-only and --output-format json returns stats.

**Do this**

1. Set maxSessionTurns in the project settings.
2. Use plan mode for analysis jobs.
3. Log the stats field of each run.

```text
# settings.json: { "model": { "maxSessionTurns": 10 } }
gemini -p "list TODO comments" --approval-mode plan --output-format json
```

**What it costs you**: A turn limit is not a money limit and can stop a task halfway.

**How to verify it worked**: Check the exit code and the stats field.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Gemini CLI headless mode](https://geminicli.com/docs/cli/headless/), tier A, accessed 2026-12-28
- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), tier A, accessed 2026-12-28
