---
id: cc-instructions-path-rules
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Pravidla omez na soubory, kterých se týkají"
---
# Scope rules to the files that need them

**What it fixes**: One global instruction file accumulates contradictory and irrelevant domain rules.

**In Czech**: Path-scoped rules nenačítají frontendové, databázové a release pokyny do každého úkolu.

**Why it works**: Nested memory and rules load according to repository location and path scope.

**Do this**

1. Split domain-specific rules from root CLAUDE.md.
2. Place nested CLAUDE.md files near their code or use path-scoped rules.
3. Keep cross-cutting constraints at the root.

```text
.claude/rules/frontend.md
.claude/rules/database.md
```

**What it costs you**: Poor scoping can hide a rule that should have been global.

**How to verify it worked**: Open a task outside the scoped path and confirm the rule is absent in /context.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage Claude's memory](https://code.claude.com/docs/en/memory), tier A, accessed 2026-08-21
