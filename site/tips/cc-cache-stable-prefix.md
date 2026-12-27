---
id: cc-cache-stable-prefix
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.260 and later for the effort exception"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž cached prefix stabilní"
---
# Keep the cached prefix stable

**What it fixes**: A seemingly small setting change can make the next request reprocess the entire prefix.

**In Czech**: Uprostřed produktivní session neměň model, fast mode ani definice tools. Změna effortu cache nerozbije jen u novějších modelů.

**Why it works**: Model, fast mode and tool definitions participate in cache keys or system/tool prefixes, so changing them invalidates the matching prefix. Effort has its own cache on most models, but with an API key or a Claude subscription the cache stays intact on Fable 5.1 and later, Opus 5.5 and later, Sonnet 5.5 and later, and Haiku 5.5; on Bedrock, Google Cloud or a Claude apps gateway that needs 2.1.347 or later. With CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS or a HIPAA configuration the next request has no cache hits. With tool search active, the tool list stays fixed when MCP servers come and go.

**Do this**

1. Choose model and effort before the first substantial turn.
2. Keep the MCP/tool set stable.
3. When a switch of model or fast mode is necessary, make it at a phase boundary and expect one cold turn. Check the model list above before assuming an effort change is free.

```text
claude --model sonnet --effort medium
```

**What it costs you**: Stability is not a reason to stay on an unsuitable model.

**How to verify it worked**: Watch cache_read_input_tokens; after a switch, expect the next turn to lose the prior hit and later turns to warm again.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: On models other than those listed, switching effort repeatedly to save a few thinking tokens can destroy much larger cache savings.

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), tier A, accessed 2026-12-27
