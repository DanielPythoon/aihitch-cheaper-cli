---
id: cc-cache-new-session-after-upgrade
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Věz, co upgrade udělá s cache"
---
# Know what an upgrade does to the cache

**What it fixes**: A convenient resume can cost more than a concise written re-brief.

**In Czech**: Obnovená konverzace si ve výchozím stavu nechává svůj systémový prompt; první nová konverzace po upgradu staví cache od začátku.

**Why it works**: A new version typically changes the system prompt or tool definitions, so the first new conversation after an upgrade builds its cache from the top. A resumed conversation keeps the prompt it started with until it is compacted. Auto-update applies on the next launch, never mid-session.

**Do this**

1. Resume the old session when you need its state; the upgrade alone does not change its system prompt.
2. After a break longer than the cache lifetime, expect a cold first turn and compare resuming with a short handoff.
3. Set DISABLE_AUTOUPDATER=1 if you want to choose when upgrades apply, and update manually with claude update.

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

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
