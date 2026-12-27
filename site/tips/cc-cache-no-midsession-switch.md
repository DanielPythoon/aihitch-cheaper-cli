---
id: cc-cache-no-midsession-switch
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.358"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Model, effort a fast mode vol na začátku session"
---
# Choose model, effort, and fast mode before the session grows

**What it fixes**: A late /model or /fast toggle in a long session silently pays for the entire history again at full input price.

**In Czech**: Každý model i rychlost mají vlastní cache. Přepnutí uprostřed práce znovu načte celou konverzaci bez cache.

**Why it works**: Prompt cache keys include the model and speed; /model, /fast, and on most models an effort change make the next request miss the cache. With an API key or subscription, effort changes keep the cache on Fable 5.1+, Opus 5.5+, Sonnet 5.5+, and Haiku 5.5. Dropping old images from a long conversation also reprocesses history from that point.

**Do this**

1. Decide model and fast mode before the first real prompt.
2. If a task needs a different model, write a handoff and start a new session with that model instead of switching late.
3. Turn fast mode on at session start, never halfway through.
4. Attach screenshots and PDFs sparingly in long sessions.

```text
claude --model sonnet --effort medium
# need Opus for a hard step? handoff + new session:
claude --model opus
```

**What it costs you**: Staying on a weaker model to protect the cache is a false saving when the task needs a stronger one; switch deliberately, early, or via a new session.

**How to verify it worked**: Compare cache_read_input_tokens on the turn after a /model switch with the turn before it in /usage or JSON telemetry.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-12-27
- [Speed up responses with fast mode](https://code.claude.com/docs/en/fast-mode), tier A, accessed 2026-12-27
