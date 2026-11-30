---
id: cross-handoff-file
tool: cross-tool
category: workflow
evidence: REPORTED
applies_from: "Cross-tool practice; verified structurally 2026-08-21"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před změnou toolu nebo session napiš handoff"
---
# Write a handoff before changing tools or sessions

**What it fixes**: Cross-tool handoffs often duplicate chat history while omitting actual repository state.

**In Czech**: Malý trvalý state soubor je levnější a auditovatelnější než přehrát obří konverzaci jinému agentovi.

**Why it works**: A structured file carries only objective, decisions, changed files, tests, and next actions.

**Do this**

1. Write facts, not a transcript.
2. Link files and failing commands.
3. Have the receiving agent verify git/worktree state before acting.

```text
Create HANDOFF.md with: objective; acceptance criteria; decisions; changed files; test results; unresolved risks; next three actions.
```

**What it costs you**: A bad handoff can omit tacit constraints.

**How to verify it worked**: Start a clean session from the handoff and confirm it can state the task and repository status correctly.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
- [Codex AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md), tier A, accessed 2026-08-21
