---
id: cc-cache-serial-warmup
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před paralelním fan-outem nejdřív zahřej společný context"
---
# Warm shared context before parallel fan-out

**What it fixes**: Launching many identical workers at once can pay multiple cache-write premiums.

**In Czech**: Paralelní cold requesty nemohou sdílet cache entry, která ještě nevznikla.

**Why it works**: Anthropic's cache is available to other requests only after the first response begins.

**Do this**

1. Send one representative request first.
2. Wait until its response begins or completes.
3. Then fan out only genuinely independent tasks.

```text
# Warm one request first; then launch the bounded worker batch.
```

**What it costs you**: Serial warm-up adds latency before fan-out.

**How to verify it worked**: Compare cache_creation_input_tokens across a cold simultaneous batch and a serial-warm batch.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), tier A, accessed 2026-08-21
