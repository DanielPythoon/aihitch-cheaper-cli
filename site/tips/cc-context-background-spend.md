---
id: cc-context-background-spend
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (idleCompaction needs 2.1.290+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni spotřebu na pozadí, o kterou nestojíš"
---
# Stop background spend you did not ask for

**What it fixes**: Usage climbs in a long session even while nobody types, because background turns resend context.

**In Czech**: Idle compaction, goal check-iny, návrhy promptů, zprávy z jiných session a smyčky mohou utrácet tokeny mezi tvými prompty.

**Why it works**: Claude Code documents several idle or automatic turns: /loop and scheduled tasks send full context on each firing, goals check in up to three times while idle, long idle conversations can be compacted, and prompt suggestions run a short request after each response. Each has an off switch.

**Do this**

1. Stop /loop and scheduled tasks you no longer watch.
2. Set idleCompaction to false (v2.1.290+).
3. Set CLAUDE_CODE_GOAL_CHECKIN_MINUTES=0 if you do not use goal check-ins.
4. Set promptSuggestionEnabled to false if you ignore suggestions.
5. Set crossSessionInbound to hold if other sessions message this one.

```text
// ~/.claude/settings.json
{
  "idleCompaction": false,
  "promptSuggestionEnabled": false,
  "crossSessionInbound": "hold"
}
# shell:
export CLAUDE_CODE_GOAL_CHECKIN_MINUTES=0
```

**What it costs you**: Without idle compaction a long session resumes at full size.; Held cross-session messages are not delivered until crossSessionInbound becomes accept.; Without check-ins a stalled goal waits for you.

**How to verify it worked**: Leave a session idle for an hour and compare /usage before and after with and without the settings.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
- [Claude Code settings](https://code.claude.com/docs/en/settings), tier A, accessed 2026-12-27
- [Interactive mode](https://code.claude.com/docs/en/interactive-mode), tier A, accessed 2026-12-27
- [Claude Code cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging), tier A, accessed 2026-12-27
