---
id: cc-workflow-max-turns
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (flag documented; not listed in claude --help)"
verified: 2026-11-30
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Omez počet tahů v headless bězích"
---
# Cap agentic turns in headless runs

**What it fixes**: A CI or cron job hits an unsolvable step and keeps trying, re-reading its whole context each turn until a timeout.

**In Czech**: claude -p --max-turns N nebo CLAUDE_CODE_MAX_TURNS zastaví skriptovaný běh, který by jinak dokola zkoušel úkol, jenž nedokončí.

**Why it works**: --max-turns limits agentic turns in print mode, with no limit by default. CLAUDE_CODE_MAX_TURNS applies the same cap when no flag is passed; the flag wins when both are set, and a value that is not a positive integer stops Claude Code at startup. It complements --max-budget-usd, which caps dollars rather than turns.

**Do this**

1. Measure how many turns your scripted task normally needs.
2. Set the cap at roughly twice that.
3. Treat a run that hits the cap as a failure in your script and review it.

```text
claude -p --max-turns 12 "Fix the failing lint errors in src/"
# or for every run in this shell:
export CLAUDE_CODE_MAX_TURNS=12
```

**What it costs you**: A cap set too low stops a healthy run halfway and can leave a partial edit.; Print mode only.

**How to verify it worked**: Give a run an impossible task with a cap of 3 and confirm it stops after three turns with a non-success result.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference), tier A, accessed 2026-11-30
- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-11-30
