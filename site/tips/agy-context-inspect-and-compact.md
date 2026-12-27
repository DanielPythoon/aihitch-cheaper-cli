---
id: agy-context-inspect-and-compact
tool: agy-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Kontroluj /context a spouštěj /compact včas před automatikou"
---
# Audit /context and run proactive /compact before auto-compaction

**What it fixes**: Waiting for late background compaction drags megabytes of stale tool output through dozens of expensive turns.

**In Czech**: /context ukazuje práh automatického kompaktování; včasná kontrola a /compact na konci fáze brání nafouknutí okna.

**Why it works**: /context shows message, rule, and MCP token shares; /compact [message] summarizes the conversation into a checkpoint and then answers the message with the compacted context; the message also guides what the summary emphasizes.

**Do this**

1. Run /context whenever a session feels sluggish or after large file reads.
2. At a phase boundary write down modified paths, failing tests and next steps, then run /compact, optionally followed by what to keep and the next request.
3. Lower the threshold with AGY_CLI_AUTO_COMPACT_OVERRIDE (e.g. 60%) if sessions routinely grow too large.

```text
/context
/compact Keep the failing test names. Now fix the first failing test
```

**What it costs you**: Over-aggressive compacting can drop nuanced context and force re-reads.

**How to verify it worked**: Re-run /context right after /compact and confirm active token count dropped while constraints stayed intact.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-27
- [Antigravity docs: Compact command](https://antigravity.google/docs/commands/compact), tier A, accessed 2026-12-27
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
- [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations), tier A, accessed 2026-12-27
- [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices), tier A, accessed 2026-12-27
