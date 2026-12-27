---
id: cc-context-autocompact
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: ">=2.1.221; verified on 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Autocompact nastav záměrně"
---
# Set autocompact intentionally

**What it fixes**: Unexpected automatic summaries can lose critical decisions or occur repeatedly in long sessions.

**In Czech**: Používej /autocompact jako viditelnou politiku, ne nouzové překvapení u limitu.

**Why it works**: /autocompact sets the auto-compact window, meaning how full the context gets before Claude Code compacts. Without a value it shows the current window.

**Do this**

1. Inspect /context first.
2. Choose the policy for the task.
3. Keep a handoff file before long autonomous runs.

```text
/autocompact
```

**What it costs you**: A window that is too small refills soon after each compaction, and a large one lets every turn carry more context.

**How to verify it worked**: Confirm the displayed policy and review retained constraints after any automatic compact.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
