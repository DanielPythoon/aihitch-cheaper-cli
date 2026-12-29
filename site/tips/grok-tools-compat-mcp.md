---
id: grok-tools-compat-mcp
tool: grok-cli
category: tool-layer
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni MCP servery, které Grok přebírá z jiných nástrojů"
---
# Turn off MCP servers that Grok imports from other tools

**What it fixes**: Servers configured for another agent can appear in Grok sessions and add tool definitions you never use there.

**In Czech**: Grok načítá MCP servery i z konfigurací Claude, Cursoru a .mcp.json.

**Why it works**: Besides config.toml Grok merges ~/.claude.json, .cursor/mcp.json and project .mcp.json. [compat.claude] mcps = false or [compat.cursor] mcps = false disables a vendor. grok inspect shows each server and its origin.

**Do this**

1. Run grok inspect and read the origin of every server.
2. Disable the vendor import you do not need.
3. Add only the servers this project uses with grok mcp add.

```text
# ~/.grok/config.toml
[compat.claude]
mcps = false
[compat.cursor]
mcps = false
```

**What it costs you**: Tools you relied on disappear until you add them to config.toml.

**How to verify it worked**: grok inspect no longer lists servers from the disabled sources.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: MCP servers](https://docs.grok.com/build/features/mcp-servers), tier A, accessed 2026-12-28
