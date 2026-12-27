---
id: cc-routing-web-search-model
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: "Claude Code 2.1.349+"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: medium
origin: new
title_cs: "Hledání na webu nech levnějšímu modelu"
---
# Run web search on a cheaper model

**What it fixes**: Search summarizing runs on the expensive model that asked for it.

**In Czech**: CLAUDE_CODE_WEB_SEARCH_MODEL vybere model, který hledá na webu a shrnuje výsledky.

**Why it works**: The variable takes an alias, a model ID or inherit, in local sessions.

**Do this**

1. Set it to sonnet or a smaller model.
2. Check important claims on the source page.

```text
export CLAUDE_CODE_WEB_SEARCH_MODEL=sonnet
```

**What it costs you**: A smaller model can summarize sources less faithfully.

**How to verify it worked**: Run one search and check the per-model usage in /usage.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
