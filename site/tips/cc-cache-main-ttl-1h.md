---
id: cc-cache-main-ttl-1h
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (setting needs 2.1.242+)"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Při pauzách v API session použij hodinovou cache"
---
# Use a one-hour cache for paused API sessions

**What it fixes**: Reviewing a diff or a meeting longer than five minutes turns the next turn into a full cache write of the conversation.

**In Czech**: Na API klíči, cloudu a usage credits vydrží cache hlavní konverzace pět minut. promptCacheTtl 1h ji udrží přes přestávky.

**Why it works**: promptCacheTtl ("5m" or "1h", v2.1.242+) sets the main conversation TTL; subscriptions within plan usage already get one hour. One-hour writes cost more than five-minute writes, so it pays only when you actually return after more than five minutes.

**Do this**

1. Check your billing mode first; on a subscription within plan usage this is already the default.
2. Set promptCacheTtl to 1h for sessions with natural pauses.
3. Keep the 5m default for short scripted bursts.

```text
// .claude/settings.json
{ "promptCacheTtl": "1h" }
# or for one run:
CLAUDE_CODE_PROMPT_CACHE_TTL=1h claude
```

**What it costs you**: On short bursts the higher one-hour write rate is wasted.

**How to verify it worked**: Pause 10 minutes between two turns and compare cache_creation_input_tokens with and without the setting.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-11-29
- [Claude Code settings](https://code.claude.com/docs/en/settings), tier A, accessed 2026-11-29
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), tier A, accessed 2026-11-29
