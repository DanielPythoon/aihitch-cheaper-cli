---
id: cc-cache-exclude-dynamic
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Odstraň strojově specifické sekce ze sdíleného prefixu"
---
# Strip per-machine context from shared cache prefixes

**What it fixes**: Machine-specific paths inside the system prompt invalidate prompt caches across teammates and CI runners.

**In Czech**: --exclude-dynamic-system-prompt-sections přesune cwd, prostředí, cesty paměti a git status do první zprávy uživatele.

**Why it works**: Keeping the static system prompt identical across machines improves cross-user and CI prompt-cache reuse.

**Do this**

1. Enable --exclude-dynamic-system-prompt-sections on shared CI or team templates.
2. Keep default system prompt structure when using this flag.
3. Avoid mixing custom --system-prompt overrides that disable the relocation.

```text
claude -p --exclude-dynamic-system-prompt-sections --output-format json 'Run review rubric'
```

**What it costs you**: Ignored if you pass a full custom --system-prompt.

**How to verify it worked**: Compare cache_read_input_tokens across two different working directories or CI runners.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-11-29
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-11-29
