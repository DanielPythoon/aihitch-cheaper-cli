---
id: cc-cache-stable-prefix
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž cached prefix stabilní"
---
# Keep the cached prefix stable

**What it fixes**: A seemingly small setting change can make the next request reprocess the entire prefix.

**In Czech**: Uprostřed produktivní session neměň model, effort, fast mode ani definice tools.

**Why it works**: Those settings participate in cache keys or system/tool prefixes; changing them invalidates the matching prefix.

**Do this**

1. Choose model and effort before the first substantial turn.
2. Keep the MCP/tool set stable.
3. When a switch is necessary, make it at a phase boundary and expect one cold turn.

```text
claude --model sonnet --effort medium
```

**What it costs you**: Stability is not a reason to stay on an unsuitable model.

**How to verify it worked**: Watch cache_read_input_tokens; after a switch, expect the next turn to lose the prior hit and later turns to warm again.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Switching effort repeatedly to save a few thinking tokens can destroy much larger cache savings.

**Sources**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-08-21
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), tier A, accessed 2026-08-21
