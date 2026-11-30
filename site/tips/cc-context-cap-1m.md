---
id: cc-context-cap-1m
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Kontext 1M používej jen vědomě"
---
# Use the 1M context window only on purpose

**What it fixes**: Every turn re-reads the whole context, so a session that drifts to hundreds of thousands of tokens costs more per turn and often answers worse.

**In Czech**: S oknem 1M čeká autocompact zhruba do 967K tokenů a na některých tarifech se 1M kontext účtuje z usage credits.

**Why it works**: CLAUDE_CODE_DISABLE_1M_CONTEXT=1 keeps sessions at a 200K window. On Pro, Opus 4.6 and Sonnet 4.6 with 1M need usage credits; on Max, Ultra, Team, and Enterprise, Sonnet 4.6 with 1M does.

**Do this**

1. Keep 1M for tasks that truly need a large codebase in view at once.
2. Otherwise set CLAUDE_CODE_DISABLE_1M_CONTEXT=1 or pick an earlier /autocompact window.
3. Prefer /clear and handoff files over ever-growing sessions.

```text
export CLAUDE_CODE_DISABLE_1M_CONTEXT=1
# or keep 1M but compact earlier:
claude --autocompact 200000
```

**What it costs you**: Tasks that need very large context compact earlier and may lose detail.

**How to verify it worked**: Run /context in a long session and confirm the window shows 200K.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-11-29
