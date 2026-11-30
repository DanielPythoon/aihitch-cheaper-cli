---
id: cc-tools-cli-over-mcp
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Místo MCP serveru použij nainstalované CLI"
---
# Prefer an installed CLI over an MCP server

**What it fixes**: Connecting an MCP server for a service that already has a good CLI adds per-tool metadata to every session.

**In Czech**: gh, aws, gcloud nebo sentry-cli nepřidávají do kontextu žádný seznam nástrojů. MCP server pro stejnou službu ano.

**Why it works**: Claude Code runs CLIs through Bash, so the only context cost is the command and its (filterable) output. The official cost guide calls them more context-efficient than MCP servers.

**Do this**

1. List MCP servers with /mcp.
2. Remove those whose service has an authenticated CLI on the machine.
3. Tell Claude in CLAUDE.md which CLI to use (one line).

```text
claude mcp remove github
gh auth status
# CLAUDE.md: Use gh for GitHub work.
```

**What it costs you**: Some MCP servers expose structured data or actions the CLI lacks.; CLI output can be large; filter it.

**How to verify it worked**: Compare /context before and after removing the server, then run one typical task to confirm the CLI covers it.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-11-29
- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp), tier A, accessed 2026-11-29
