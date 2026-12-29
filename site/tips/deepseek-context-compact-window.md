---
id: deepseek-context-compact-window
tool: deepseek
category: context-hygiene
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav menší okno pro kompaktování, než má ukázka DeepSeeku"
---
# Set a smaller compaction window than the DeepSeek example

**What it fixes**: A very large window means every late turn sends hundreds of thousands of tokens, cached or not.

**In Czech**: Ukázka nechá kontext narůst až na 786432 tokenů, než se zkompaktuje.

**Why it works**: CLAUDE_CODE_AUTO_COMPACT_WINDOW sets the window that Claude Code compacts against. DeepSeek models offer 1M context, and the example uses 786432.

**Do this**

1. Pick a window that fits your normal task, for example 200000.
2. Use /clear between unrelated tasks.
3. Raise it only when a task really needs the whole repository in view.

```text
export CLAUDE_CODE_AUTO_COMPACT_WINDOW=200000
```

**What it costs you**: Earlier compaction can drop detail; it also resets the cached prefix.

**How to verify it worked**: Run /context in a long session and check that compaction starts earlier.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), tier A, accessed 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), tier A, accessed 2026-12-28
