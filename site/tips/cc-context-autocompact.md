---
id: cc-context-autocompact
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: ">=2.1.221; verified on 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Autocompact nastav záměrně"
---
# Set autocompact intentionally

**What it fixes**: Unexpected automatic summaries can lose critical decisions or occur repeatedly in long sessions.

**In Czech**: Používej /autocompact jako viditelnou politiku, ne nouzové překvapení u limitu.

**Why it works**: Current Claude Code exposes an autocompact control and a context inspector.

**Do this**

1. Inspect /context first.
2. Choose the policy for the task.
3. Keep a handoff file before long autonomous runs.

```text
/autocompact
```

**What it costs you**: Turning it off risks hitting the context limit.

**How to verify it worked**: Confirm the displayed policy and review retained constraints after any automatic compact.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-08-21
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-08-21
