---
id: cc-tools-disable-claudeai-connectors
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Na programování nestahuj konektory z claude.ai"
---
# Do not fetch claude.ai connectors for coding

**What it fixes**: Mail, calendar or drive tools ride along into a code session.

**In Czech**: disableClaudeAiConnectors: true nepustí do Claude Code konektory z účtu claude.ai.

**Why it works**: A true in any settings file applies; servers passed with --mcp-config are unaffected. ENABLE_CLAUDEAI_MCP_SERVERS=false does it for one session.

**Do this**

1. Set it in the project settings of code repositories.
2. Block single connectors with deniedMcpServers when you need some.

```text
{
  "disableClaudeAiConnectors": true
}
```

**What it costs you**: Claude can no longer read those sources.

**How to verify it worked**: Run /mcp and /context and confirm the connectors are gone.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), tier A, accessed 2026-12-27
- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), tier A, accessed 2026-12-27
