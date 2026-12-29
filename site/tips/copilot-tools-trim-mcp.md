---
id: copilot-tools-trim-mcp
tool: copilot-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nepotřebné MCP servery vypni ještě před session"
---
# Turn off MCP servers you do not need, before the session

**What it fixes**: A coding task carries the tools of servers it never calls.

**In Czech**: Definice nástrojů zvětšují kontext každého požadavku, i u vestavěného GitHub MCP serveru.

**Why it works**: --disable-mcp-server turns off one server and --disable-builtin-mcps the built-in ones for the run. /mcp disable does it inside a session, but changing tools mid-session invalidates the cache.

**Do this**

1. List servers with /mcp list.
2. Start routine work with the built-in ones disabled.
3. Add a server back only for the task that needs it.

```text
copilot --disable-builtin-mcps
copilot --disable-mcp-server=SERVER-NAME
```

**What it costs you**: The agent cannot use what you disabled, for example GitHub issues.

**How to verify it worked**: Compare the MCP Tools line in /context.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
- [Optimizing your AI usage in GitHub Copilot](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage), tier A, accessed 2026-12-28
