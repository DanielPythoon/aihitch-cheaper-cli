---
id: codex-workflow-ephemeral-clean
tool: codex-cli
category: workflow
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0+ for --effort"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Pro čisté skripty použij --ephemeral a --ignore-user-config"
---
# Use --ephemeral and --ignore-user-config for clean scripts

**What it fixes**: MCP servers from the global ~/.codex/config.toml quietly inflate headless jobs that should be lean and predictable.

**In Czech**: Jednorázové skripty přes codex exec spouštěj bez ukládání historie a bez načítání osobního config.toml.

**Why it works**: --ephemeral skips disk session persistence. --ignore-user-config skips only $CODEX_HOME/config.toml, and --ignore-rules skips user and project execpolicy .rules files. Project .codex/config.toml, system or cloud config and AGENTS.md still apply.

**Do this**

1. Add --ephemeral to CI and one-shot shell pipelines.
2. Add --ignore-user-config when personal MCP servers are not needed.
3. Pass explicit -m, -s read-only and, on 0.180+, --effort.

```text
codex exec --ephemeral --ignore-user-config -m gpt-6-luna -s read-only --effort low --json 'Check package scripts'
```

**What it costs you**: Cannot resume an --ephemeral run later.; Auth still reads from CODEX_HOME.

**How to verify it worked**: Verify no new session rollout file is written, and remember that project config and AGENTS.md still apply.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), tier A, accessed 2026-12-27
- [Codex basic configuration](https://learn.chatgpt.com/docs/config-file/config-basic), tier A, accessed 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-12-27
- [Codex CLI 0.180.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.180.0), tier A, accessed 2026-12-27
