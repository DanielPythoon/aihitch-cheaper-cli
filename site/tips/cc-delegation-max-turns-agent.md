---
id: cc-delegation-max-turns-agent
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.246+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Subagentům dej maxTurns a otestuj ho"
---
# Give subagents a maxTurns limit and test it

**What it fixes**: A lookup agent can keep searching long after it has the answer.

**In Czech**: maxTurns ve frontmatter agenta subagenta zastaví a jeho výstup označí jako částečný.

**Why it works**: At the limit Claude Code returns the output marked partial and can resume the agent. Unknown field names are ignored without an error, so spelling matters.

**Do this**

1. Add maxTurns to narrow agents.
2. Run a canary that needs more turns and confirm it stops.

```text
---
name: locator
description: Finds files and symbols only
tools: Read, Grep, Glob
maxTurns: 8
---
```

**What it costs you**: Resuming a stopped agent can cost more than letting it finish.

**How to verify it worked**: Give the agent a task that needs more turns and check for the partial marker.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Contradictions resolved**

- A user report said maxTurns was not honored on 2.1.214; the issue is closed. Test it on your version.

**Sources**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-12-27
- [Subagent maxTurns report](https://github.com/anthropics/claude-code/issues/79303), tier B, accessed 2026-12-27
