---
id: cc-context-clear-unrelated
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Před nesouvisejícím úkolem session vyčisti"
---
# Clear before an unrelated task

**What it fixes**: Every later turn can keep reading context that no longer helps the current objective.

**In Czech**: Krátký re-brief je levnější než donekonečna přenášet nesouvisející historii.

**Why it works**: A new session removes unrelated history, while a compacted session still carries a generated summary.

**Do this**

1. Save decisions and remaining work to a short handoff file.
2. Run /clear between unrelated objectives.
3. Paste only the handoff and exact acceptance criteria.

```text
/clear
```

**What it costs you**: Unwritten decisions are lost.; The first request in the new session is a cold cache write.

**How to verify it worked**: Compare context percentage before and after, then confirm the new session still has all required facts.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-08-21
