---
id: cc-context-rewind-branch
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Opuštěnou větev vrať pomocí rewind"
---
# Rewind an abandoned branch

**What it fixes**: Compacting a failed investigation teaches the next phase about irrelevant attempts.

**In Czech**: Když je poslední směr slepý, rewind zachová užitečný cached prefix bez shrnutí odbočky.

**Why it works**: Rewind restores an earlier conversation point and reuses the prefix that existed there.

**Do this**

1. Identify the last sound checkpoint.
2. Use /rewind instead of compacting a large failed branch.
3. Restate the corrected objective.

```text
/rewind
```

**What it costs you**: Any useful facts from rewound turns must be copied first.

**How to verify it worked**: Check that the abandoned turns are absent and cache_read_input_tokens remain non-zero on the next turn.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-08-21
- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-08-21
