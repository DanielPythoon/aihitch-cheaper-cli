---
id: cc-cache-tool-changes-without-tool-search
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "Bez tool search nastav nástroje a MCP před první zprávou"
---
# Without tool search, set tools and MCP before the first message

**What it fixes**: A small permission change makes the next request reprocess the whole prefix.

**In Czech**: Když se definice nástrojů načítají předem, připojení či odebrání MCP nebo zákaz celého nástroje uprostřed session rozbije cache.

**Why it works**: With tool search active, the default on supported models, the tool list stays fixed and the cache survives. Without it (switched off or unavailable) a changed definition list invalidates the cache.

**Do this**

1. Check whether tool search is on for your platform.
2. If it is not, choose servers and deny rules before starting.
3. Scoped rules such as Bash(rm *) are safe.

```text
# deny whole tools before the session starts, not during it
# .claude/settings.json
{
  "permissions": { "deny": ["WebFetch"] }
}
```

**What it costs you**: You cannot adjust tools freely during a session.

**How to verify it worked**: Watch cache_read_input_tokens on the turn after a change.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
