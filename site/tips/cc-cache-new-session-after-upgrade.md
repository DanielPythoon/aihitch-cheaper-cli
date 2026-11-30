---
id: cc-cache-new-session-after-upgrade
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Po upgradu začni novou session"
---
# Start fresh after an upgrade

**What it fixes**: A convenient resume can cost more than a concise written re-brief.

**In Czech**: Obnovení dlouhé konverzace z doby před upgradem může vynutit cold reprocess kvůli změně system promptu.

**Why it works**: Claude Code upgrades can alter the system prefix, so the previous cache key no longer matches.

**Do this**

1. Save a short handoff before updating.
2. Launch a new session after the update.
3. Resume the old one only when reconstructing its state would cost more.
4. Set DISABLE_AUTOUPDATER=1 if you want upgrades to land between tasks, not in the middle of a long session, and update manually with claude update.

```text
claude --version
claude
# control when upgrades apply:
export DISABLE_AUTOUPDATER=1
claude update
```

**What it costs you**: A new session must reconstruct essential state.; With the auto-updater off, security and bug fixes arrive only when you update manually.

**How to verify it worked**: Compare the first-turn cache read on an old resumed session with a new handoff session.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-11-29
