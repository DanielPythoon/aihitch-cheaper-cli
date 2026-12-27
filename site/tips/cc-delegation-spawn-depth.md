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
# Turn off nested subagents

**What it fixes**: Each layer multiplies the number of contexts, and the deepest ones are hard to see.

**In Czech**: CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH je výchozí 3 vrstvy. Hodnota 1 subagentům zakáže spouštět další.

**Why it works**: The variable sets how many subagent layers are allowed below the main conversation. It can be adjusted but not removed.

**Do this**

1. Set it to 1 for everyday work.
2. Raise it only for an orchestration you designed and measured.

```text
export CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1
```

**What it costs you**: Workflows that rely on nested delegation stop working.

**How to verify it worked**: Ask a subagent to delegate further and confirm it cannot.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-12-27
