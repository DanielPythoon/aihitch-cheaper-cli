---
id: cc-tools-builtin-subset
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Omez vestavěné nástroje v úzkých úlohách"
---
# Restrict built-in tools in narrow jobs

**What it fixes**: Even with empty MCP, full built-in tool sets expose Edit, Bash, or WebFetch when a task only needs Read and Grep.

**In Czech**: --tools a --disallowedTools odeberou nepotřebná schémata vestavěných nástrojů a brání zbytečným odbočkám.

**Why it works**: Passing --tools "Read,Grep,Glob" or "" narrows the active tool catalog and enforces read-only execution.

**Do this**

1. Pass --tools "Read,Grep,Glob" for pure code search or audit jobs.
2. Use --tools "" for pure text transforms.
3. Combine with --strict-mcp-config when no external tools are needed.

```text
claude -p --tools "Read,Grep,Glob" --strict-mcp-config --mcp-config '{"mcpServers":{}}' 'Locate auth entry point'
```

**What it costs you**: Omitting Bash or Edit prevents the model from running tests or applying fixes in that run.

**How to verify it worked**: Inspect init event tools list in --output-format stream-json to confirm only requested tools load.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-11-29
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-11-29
