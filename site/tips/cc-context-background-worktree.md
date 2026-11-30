---
id: cc-context-background-worktree
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vedlejší úkoly odděl pomocí --bg a --worktree"
---
# Offload side tasks with --bg and --worktree

**What it fixes**: Mixing two unrelated edits or long builds in one chat forces early compaction and file re-reads.

**In Czech**: Dlouhé nebo souběžné úkoly spusť v izolovaných background sessions a git worktree místo zahlcení hlavního okna.

**Why it works**: claude -w <name> --bg creates an isolated git worktree and background session managed via claude attach, logs, stop, and rm.

**Do this**

1. Keep the main interactive thread focused on one objective.
2. Spawn parallel independent tasks with -w <branch> --bg.
3. Clean up finished sessions with claude rm <id> and check claude purge for stale projects.

```text
claude -w fix-tests --bg 'Fix failing API tests and report summary'
```

**What it costs you**: Each background worktree starts with its own cold context window.; Disk space grows if old worktrees are not removed.

**How to verify it worked**: Monitor with claude agents and claude logs <id> without touching the active interactive context.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-11-29
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-11-29
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-11-29
