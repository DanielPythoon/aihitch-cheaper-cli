---
id: gemini-tools-limit-mcp-output
tool: gemini-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Povol jen používané MCP nástroje a omez výstup"
---
# Allow only the MCP tools you use and cap tool output

**What it fixes**: A server exposes dozens of tools and a noisy command floods the context.

**In Czech**: includeTools je seznam povolených nástrojů serveru; tools.truncateToolOutputThreshold omezí dlouhé výstupy.

**Why it works**: Only tools listed in includeTools are available from that server. gemini mcp disable turns a whole server off.

**Do this**

1. List servers with gemini mcp list.
2. Add includeTools or disable the server.
3. Lower the truncation threshold for noisy projects.

```text
{
  "mcpServers": {
    "myserver": { "command": "my-mcp-server", "includeTools": ["search"] }
  },
  "tools": { "truncateToolOutputThreshold": 20000 }
}
```

**What it costs you**: Truncation can hide the actual error; the value is an example.

**How to verify it worked**: /mcp desc lists only the allowed tools.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), tier A, accessed 2026-12-28
