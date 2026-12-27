---
id: cc-workflow-bare-scripts
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Pro lehké skripty použij --bare"
---
# Use --bare for lean scripted runs

**What it fixes**: Automated claude -p jobs inherit interactive customizations, hooks, and CLAUDE.md overhead they do not need.

**In Czech**: Minimální režim přeskočí hooky, LSP, synchronizaci pluginů, auto-memory, keychain i automatické načítání CLAUDE.md.

**Why it works**: --bare sets CLAUDE_CODE_SIMPLE=1 and requires explicit context flags plus ANTHROPIC_API_KEY or apiKeyHelper.

**Do this**

1. Pass --bare on deterministic claude -p jobs.
2. Supply only the exact context via --append-system-prompt or --mcp-config.
3. Authenticate with ANTHROPIC_API_KEY or apiKeyHelper because OAuth and keychain are skipped.

```text
claude -p --bare --model haiku --effort low 'Summarize git diff --stat'
```

**What it costs you**: Cannot read OAuth or macOS keychain credentials.; Skips project CLAUDE.md unless you supply it.; Hooks never run in bare mode, even when passed with --settings or a plugin, so do not use --bare where a hook is a safety control.

**How to verify it worked**: Run claude -p --bare --output-format json and confirm startup context and hooks are absent.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), tier A, accessed 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
