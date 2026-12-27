---
id: cc-context-background-worktree
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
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
2. Spawn parallel independent tasks with -w <name> --bg.
3. Clean up finished sessions with claude rm <id>. claude purge deletes a project's transcripts and history, so use it only for that and preview with --dry-run first.

```text
claude -w fix-tests --bg 'Fix failing API tests and report summary'
```

**What it costs you**: Each background worktree starts with its own cold context window.; Disk space grows if old worktrees are not removed.

**How to verify it worked**: Monitor with claude agents and claude logs <id> without touching the active interactive context.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code agent view](https://code.claude.com/docs/en/agent-view), tier A, accessed 2026-12-27
- [Claude Code worktrees](https://code.claude.com/docs/en/worktrees), tier A, accessed 2026-12-27
- [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference), tier A, accessed 2026-12-27
