---
id: cc-reasoning-low-simple
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.260 and later for the cache exception"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Na deterministickou práci nastav nízký effort"
---
# Use low effort for deterministic work

**What it fixes**: Thinking tokens are billed output tokens, so excessive effort has a direct cost.

**In Czech**: Formátování, lookup a úzké editace obvykle nepotřebují maximální reasoning budget.

**Why it works**: Claude Code exposes a session effort flag; the model spends less internal reasoning at lower settings.

**Do this**

1. Classify the task before launch.
2. Use low for mechanical work and raise it only when quality evidence demands it.
3. Prefer choosing effort at the start; on models outside the list in cc-cache-stable-prefix, do not switch repeatedly inside one cache-sensitive session.

```text
claude --model sonnet --effort low
```

**What it costs you**: Low effort can reduce reliability on multi-step debugging.; On most models changing effort mid-session breaks the next prompt-cache hit; with an API key or a Claude subscription it does not on Fable 5.1 and later, Opus 5.5 and later, Sonnet 5.5 and later, and Haiku 5.5 (on Bedrock, Google Cloud or a Claude apps gateway this needs 2.1.347 or later).

**How to verify it worked**: Inspect thinking token counts and run the same correctness checks at both efforts.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
