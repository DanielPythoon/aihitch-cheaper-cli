---
id: cc-workflow-max-budget
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zastropuj útratu přes --max-budget-usd a vypni ukládání historie"
---
# Cap headless spend and skip throwaway transcripts

**What it fixes**: Autonomous loops in CI or cron scripts can burn unexpected API funds if a test retry loops indefinitely.

**In Czech**: --max-budget-usd nastaví dolarový strop pro API volání v režimu -p a --no-session-persistence session neukládá.

**Why it works**: Both flags work only with --print; the budget caps estimated API spend for that run.

**Do this**

1. Always add --max-budget-usd on unattended -p runs.
2. Add --no-session-persistence when you never resume the job.
3. Remember list-price estimates apply before custom enterprise discounts.

```text
claude -p --max-budget-usd 0.50 --no-session-persistence --output-format json 'Audit staged diff'
```

**What it costs you**: Hitting the budget stops work mid-task without completing remaining checks.; Resuming a --no-session-persistence run is not possible.

**How to verify it worked**: Check JSON result status and total_cost_usd stays under your configured limit.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-11-29
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-11-29
