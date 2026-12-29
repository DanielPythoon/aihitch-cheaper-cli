---
id: deepseek-users-effort-when-looping
tool: deepseek
category: reasoning-budget
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Když se úkol na low zacyklí, zvedni effort"
---
# Raise DeepSeek effort when a task loops on low

**What it fixes**: Repeated failed attempts cost more than one attempt with more reasoning.

**In Czech**: Od uživatelů: nízký effort není vždy levnější, když opakovaně selhává.

**Why it works**: A Hacker News user says some tasks repeatedly fail on low and pass first time on medium, and that low can get stuck in loops. DeepSeek documents low, high and max, so check how other names are mapped.

**Do this**

1. Start routine work on low.
2. After two failed attempts stop and raise the effort.
3. Start a clean session with the findings.

```text
export CLAUDE_CODE_EFFORT_LEVEL=high
```

**What it costs you**: Higher effort uses more output tokens per request.

**How to verify it worked**: The same task passes its test in one attempt.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [Hacker News: DeepSeek V4.1 Flash for coding](https://news.ycombinator.com/item?id=51021542), tier B, accessed 2026-12-28
- [DeepSeek API docs: Thinking mode](https://api-docs.deepseek.com/guides/thinking_mode), tier A, accessed 2026-12-28
