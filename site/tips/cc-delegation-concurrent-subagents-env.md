---
id: cc-delegation-concurrent-subagents-env
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (needs 2.1.217+)"
verified: 2026-11-30
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž strop souběžných subagentů"
---
# Lower the concurrent subagent ceiling

**What it fixes**: A broad request spawns many parallel subagents, each with its own context, so spend multiplies before you can react.

**In Czech**: CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS omezí, kolik subagentů běží najednou. Výchozích 20 dovolí drahý fan-out.

**Why it works**: The Agent tool refuses to spawn another subagent once this many are running in the session (default 20, v2.1.217+). It accepts a positive whole number only, so it can lower the cap but not disable it.

**Do this**

1. Set it to 3 for everyday work.
2. Raise it only for a deliberate, measured fan-out.
3. Combine with explicit instructions on batch size.

```text
export CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=3
```

**What it costs you**: Wide independent tasks finish later because subagents queue.

**How to verify it worked**: Ask for a task that would fan out to ten subagents and confirm no more than three run at the same time.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-11-30
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-11-30
