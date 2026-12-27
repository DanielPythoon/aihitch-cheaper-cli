---
id: cc-context-cap-1m
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.334 and later"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Kontext 1M používej jen vědomě"
---
# Use the 1M context window only on purpose

**What it fixes**: Every turn re-reads the whole context, so a session that drifts to hundreds of thousands of tokens costs more per turn and often answers worse.

**In Czech**: U aktuálních 1M modelů se kontext ve výchozím stavu zhušťuje zhruba u 400K. Zhruba 967K platí, jen když si to sám zapneš příkazem /autocompact 1M.

**Why it works**: Anthropic tunes the auto-compact window per model; on current 1M models (the Fable models, Sonnet 5 and later including 5.6, Haiku 5.5, Opus 4.7 and later including 5.6) the default auto window is 400K, so compaction runs near 367K. /autocompact 1M restores the full window (compaction near 967K), and CLAUDE_CODE_DISABLE_1M_CONTEXT=1 caps sessions at 200K. Opus 4.6 and Sonnet 4.6 reach 1M only through their [1m] variant, which depends on your plan.

**Do this**

1. Leave the default auto window (400K) unless a task truly needs a large codebase in view at once.
2. If you want an earlier compaction, set a smaller window with /autocompact 200k or CLAUDE_CODE_DISABLE_1M_CONTEXT=1.
3. Use /autocompact 1M only on purpose, and prefer /clear and handoff files over ever-growing sessions.

```text
/autocompact 200k
# or for one launch:
claude --autocompact 200k
# opt in to the full 1M only on purpose:
/autocompact 1M
```

**What it costs you**: Tasks that need very large context compact earlier and may lose detail.

**How to verify it worked**: Run /autocompact to see the current window; on the default you may also see a notice that the session autocompacts near 400k tokens.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-12-27
