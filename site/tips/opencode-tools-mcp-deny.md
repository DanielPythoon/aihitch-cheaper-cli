---
id: opencode-tools-mcp-deny
tool: opencode
category: tool-layer
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nepoužívané MCP servery vypni a nástroje zakaž"
---
# Disable unused MCP servers and deny unused tools

**What it fixes**: MCP tools and server instructions consume context.

**In Czech**: Vypnutý server se nepřipojí a server se všemi nástroji zakázanými přijde i o instrukce.

**Why it works**: mcp.servers.<name>.disabled replaces the version 1 key enabled. Permission rules hide tools without disconnecting the server.

**Do this**

1. List servers with opencode mcp list.
2. Disable whole servers you do not use.
3. Deny single tools with a permission rule.

```text
{
  "permissions": [ { "action": "context7_*", "resource": "*", "effect": "deny" } ]
}
```

**What it costs you**: The capability is gone for that project.

**How to verify it worked**: Compare first-turn tokens.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode MCP servers](https://opencode.ai/docs/mcp-servers), tier A, accessed 2026-12-28
