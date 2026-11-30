---
id: cc-cache-subagent-ttl
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zvyš subagentPromptCacheTtl při pauzách subagenta nad 5 minut"
---
# Raise subagentPromptCacheTtl when workers pause over 5 minutes

**What it fixes**: Long test suites or user pauses between subagent turns expire the 5-minute cache and trigger full re-writes.

**In Czech**: Subagenti mají i na předplatném výchozí 5minutové TTL; hodinové TTL brání opakovanému studenému zápisu u delších běhů.

**Why it works**: Setting subagentPromptCacheTtl to 1h (or CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL=1h) extends subagent prefix retention.

**Do this**

1. Keep the 5m default for quick one-shot lookups.
2. Set subagentPromptCacheTtl to 1h only for persistent multi-turn workers or teams.
3. Monitor cache_creation_input_tokens versus cache_read_input_tokens.

```text
CLAUDE_CODE_SUBAGENT_PROMPT_CACHE_TTL=1h claude
```

**What it costs you**: One-hour cache writes carry a higher write multiplier than five-minute writes if the subagent is only called once.

**How to verify it worked**: Check JSON telemetry on a subagent resumed after 6 minutes to verify cache reads instead of cold writes.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-11-29
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), tier A, accessed 2026-11-29
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-11-29
