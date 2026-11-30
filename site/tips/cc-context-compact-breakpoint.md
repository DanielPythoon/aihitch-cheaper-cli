---
id: cc-context-compact-breakpoint
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Compact pouštěj v přirozeném předělu"
---
# Compact at a natural checkpoint

**What it fixes**: Emergency compaction near the window limit produces a less controlled summary and itself consumes tokens.

**In Czech**: Compact spusť po dokončené fázi a řekni, co musí zůstat pro další krok.

**Why it works**: Claude creates a summary in a separate cache-compatible request; focused instructions improve what survives.

**Do this**

1. Finish a coherent phase first.
2. Record test state and unresolved questions.
3. Run /compact with a narrow preservation instruction.
4. Put a standing '# Compact instructions' section in CLAUDE.md so every compaction keeps the same essentials.
5. If you only need a summary to read, use /recap: it appends a summary and keeps the cached prefix intact.

```text
/compact Preserve modified files, test failures, architectural decisions, and the next three actions.

# In CLAUDE.md:
# Compact instructions
# When compacting, keep test output and code changes.
```

**What it costs you**: Compaction costs tokens.; A stale cold session can require reprocessing the full history.; /recap does not shrink the context; it only summarizes.

**How to verify it worked**: After compaction, ask Claude to restate constraints and compare them with the handoff.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-11-29
- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-11-29
- [Prompt caching is everything](https://claude.com/blog/lessons-from-building-claude-code-prompt-caching-is-everything), tier A, accessed 2026-11-29
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-11-29
- [Interactive mode](https://code.claude.com/docs/en/interactive-mode), tier A, accessed 2026-11-29
