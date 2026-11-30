---
id: cc-tools-code-intelligence
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Pro navigaci symbolů použij code intelligence"
---
# Use code intelligence for symbol navigation

**What it fixes**: Text search across overloaded names creates irrelevant tool output and extra turns.

**In Czech**: Semantický skok může ve velkém repu nahradit opakované grep-read-guess smyčky.

**Why it works**: Code-intelligence plugins return definitions and references directly when the language server understands the project.

**Do this**

1. Install only the language plugin needed by the repository.
2. Prefer go-to-definition/references for known symbols.
3. Fall back to text search for generated or dynamic code.

```text
/plugin
```

**What it costs you**: Language-server startup and indexing consume local resources.; Generated or metaprogrammed code may not resolve.

**How to verify it worked**: Compare tool calls and correct locations for a fixed symbol task with and without the plugin.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
