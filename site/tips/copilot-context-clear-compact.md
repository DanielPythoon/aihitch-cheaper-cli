---
id: copilot-context-clear-compact
tool: copilot-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Mezi úkoly /clear, uvnitř úkolu /compact"
---
# Clear between tasks, compact inside one

**What it fixes**: Yesterday's task still travels with today's requests.

**In Czech**: Dlouhé vlákno posílá celou historii s každým požadavkem; /ask drží odbočky mimo ni.

**Why it works**: /clear starts fresh. /compact takes focus instructions and also runs automatically at about 80 % of the window. /ask (alias /btw) answers without adding to the history.

**Do this**

1. Run /clear when the topic changes.
2. Run /compact with a focus after a finished phase.
3. Use /ask for a side question.

```text
/compact focus on the auth module and failing tests
/clear
/ask what does this error code mean?
```

**What it costs you**: Compaction cannot be undone, is itself a model call and does not guarantee cache reuse. /ask cannot use tools.

**How to verify it worked**: Run /context before and after.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
- [Context management in Copilot CLI](https://docs.github.com/en/copilot/concepts/prompting-and-context/context-management), tier A, accessed 2026-12-28
- [Optimizing your AI usage in GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage), tier A, accessed 2026-12-28
