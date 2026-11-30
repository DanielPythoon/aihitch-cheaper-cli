---
id: cc-cache-respect-ttl
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Přizpůsob rytmus práce cache TTL"
---
# Match work rhythm to cache TTL

**What it fixes**: Pausing between tightly related API turns can turn cheap cache reads into new cache writes.

**In Czech**: API-backed session mívají kratší cache okno než hlavní subscription session.

**Why it works**: Claude Code uses a one-hour TTL for subscription main sessions, while API-style paths default to five minutes; subagents use five minutes.

**Do this**

1. Record billing mode.
2. Batch related API turns without artificial delays.
3. Do not rush review or correctness merely to preserve cache.

```text
# Observe cache_creation_input_tokens and cache_read_input_tokens in JSON output.
```

**What it costs you**: Human review quality matters more than preserving a cache hit.

**How to verify it worked**: Repeat a fixed second turn inside and outside the applicable TTL and compare cache fields.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-08-21
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), tier A, accessed 2026-08-21
