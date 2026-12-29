---
id: opencode-workflow-headless-steps
tool: opencode
category: workflow
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Skriptované běhy omez agentem se steps"
---
# Bound scripted runs with an agent that has steps

**What it fixes**: A scripted run loops on the default agent with broad permissions.

**In Czech**: steps omezí počet kroků agenta; opencode run ho vybere přes --agent.

**Why it works**: On the last step tools are removed and the model summarises. New user input resets the allowance. --auto approves everything not denied.

**Do this**

1. Create a reviewer agent with steps and edit denied.
2. Run it with --agent.
3. Do not add --auto without deny rules.

```text
# .opencode/agents/reviewer.md
---
description: Reviews changes
mode: all
steps: 8
permissions:
  - action: edit
    resource: "*"
    effect: deny
---
Review the current changes.

# run:
opencode run --agent reviewer "Review this diff"
```

**What it costs you**: The task may end unfinished; steps are not a money limit.

**How to verify it worked**: The run ends with a summary and no files change.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode agents](https://opencode.ai/docs/agents), tier A, accessed 2026-12-28
- [OpenCode CLI commands](https://opencode.ai/docs/cli/commands), tier A, accessed 2026-12-28
