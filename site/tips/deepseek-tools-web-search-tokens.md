---
id: deepseek-tools-web-search-tokens
tool: deepseek
category: tool-layer
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Počítej s tím, že výsledky webového hledání platíš jako tokeny"
---
# Count web search results as DeepSeek input tokens

**What it fixes**: A search looks free while the returned pages fill the context and are paid for on every following turn.

**In Czech**: Samotné hledání na serveru se neúčtuje, ale jeho výsledky a shrnutí ano.

**Why it works**: DeepSeek supports the Claude Code web search tool. Since 18 November 2026 the search and fetch calls are not billed, but returned content is added to the context and billed as tokens, and summarizing it takes extra model requests.

**Do this**

1. Disable web search for work inside the repository.
2. When you need it, ask a narrow question.
3. Start a new session after research.

```text
claude --disallowedTools "WebSearch"
```

**What it costs you**: Without search the model can rely on outdated knowledge.

**How to verify it worked**: Ask for something recent: Claude Code should not call web search, and input tokens stay lower.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), tier A, accessed 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), tier A, accessed 2026-12-28
