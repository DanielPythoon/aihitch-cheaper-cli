---
id: cc-cache-system-prompt-snapshot
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nech zapnutý --system-prompt-snapshot pro stabilní cache"
---
# Preserve --system-prompt-snapshot on long sessions

**What it fixes**: Re-rendering dynamic prompt inputs between --resume launches breaks prefix matching.

**In Czech**: Jednorázové uložení system promptu pro konverzaci brání rozpadu cache při pokračování nebo změně příznaků.

**Why it works**: --system-prompt-snapshot on (default outside --bare) reuses the first request's rendered system prompt verbatim until compaction.

**Do this**

1. Keep --system-prompt-snapshot on in interactive and resumed workflows.
2. Use off only while actively iterating on prompt templates.
3. Write a clean handoff if you actually want updated instructions applied.

```text
claude --system-prompt-snapshot on
```

**What it costs you**: Edits to instruction files mid-conversation do not take effect until a new session or compaction.

**How to verify it worked**: Resume a session and verify cache_read_input_tokens stays high on the first resumed turn.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-11-29
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-11-29
