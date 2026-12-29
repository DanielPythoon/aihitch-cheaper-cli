---
id: deepseek-setup-claude-code
tool: deepseek
category: configuration
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Spusť Claude Code nad DeepSeek API jen v jednom shellu"
---
# Run Claude Code on the DeepSeek API in one shell only

**What it fixes**: DeepSeek has no terminal coding CLI that we found, and a permanent export in a shell profile silently redirects every later Claude Code session.

**In Czech**: DeepSeek dokumentuje proměnné prostředí, které Claude Code nasměrují na jeho Anthropic kompatibilní endpoint.

**Why it works**: ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN send requests to DeepSeek, and the model variables choose what runs. Your prompts and code then go to DeepSeek and are billed per token there.

**Do this**

1. Store the key in DEEPSEEK_API_KEY outside the repository.
2. Export the variables in a dedicated terminal, not in your profile.
3. Close that terminal to return to your normal setup.

```text
export ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic
export ANTHROPIC_AUTH_TOKEN="$DEEPSEEK_API_KEY"
export ANTHROPIC_MODEL="deepseek-flash[1m]"
export ANTHROPIC_DEFAULT_OPUS_MODEL="deepseek-flash[1m]"
export ANTHROPIC_DEFAULT_SONNET_MODEL="deepseek-flash[1m]"
export ANTHROPIC_DEFAULT_HAIKU_MODEL=deepseek-flash
export CLAUDE_CODE_SUBAGENT_MODEL=deepseek-flash
claude
```

**What it costs you**: Code leaves for a different provider with its own terms; check them before using client data.

**How to verify it worked**: Run /status in Claude Code and check the base URL; the DeepSeek usage page should show the requests.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [DeepSeek API docs: Integrate with Claude Code](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code), tier A, accessed 2026-12-28
