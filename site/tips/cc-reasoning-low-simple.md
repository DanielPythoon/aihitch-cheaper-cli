---
id: cc-reasoning-low-simple
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Pro deterministickou práci použij low effort"
---
# Use low effort for deterministic work

**What it fixes**: Thinking tokens are billed output tokens, so excessive effort has a direct cost.

**In Czech**: Formátování, lookup a úzké editace obvykle nepotřebují maximální reasoning budget.

**Why it works**: Claude Code exposes a session effort flag; the model spends less internal reasoning at lower settings.

**Do this**

1. Classify the task before launch.
2. Use low for mechanical work and raise it only when quality evidence demands it.
3. Do not switch repeatedly inside one cache-sensitive session.

```text
claude --model sonnet --effort low
```

**What it costs you**: Low effort can reduce reliability on multi-step debugging.; Changing effort mid-session breaks the next prompt-cache hit.

**How to verify it worked**: Inspect thinking token counts and run the same correctness checks at both efforts.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-08-21
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-08-21
