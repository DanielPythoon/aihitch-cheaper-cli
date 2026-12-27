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
# Disable subagent progress summaries

**What it fixes**: Subagent-heavy sessions send many small background requests that do no work on the task.

**In Czech**: CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES=1 zastaví požadavky navíc, které píšou popisky běžících subagentů.

**Why it works**: Progress summaries are separate API requests with query_source agent_summary; subagents run without them.

**Do this**

1. Export the variable.
2. Keep summaries if you rely on them to watch long agents.

```text
export CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES=1
```

**What it costs you**: The spinner no longer says what each subagent is doing.

**How to verify it worked**: With OpenTelemetry on, confirm there are no API requests with query_source agent_summary.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Contradictions resolved**

- A user report measured the summaries at 22.7% of requests in one subagent-heavy session on 2.1.233; that figure was not reproduced here.

**Sources**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
- [Agent summary request share report](https://github.com/anthropics/claude-code/issues/86879), tier B, accessed 2026-12-27
