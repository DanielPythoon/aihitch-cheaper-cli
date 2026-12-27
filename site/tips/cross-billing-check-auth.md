---
id: cross-billing-check-auth
tool: cross-tool
category: measurement
evidence: VERIFIED
applies_from: "Cross-tool 2026-11-29"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: medium
origin: new
title_cs: "Zjisti, zda běh čerpá předplatné, nebo placené API"
---
# Check whether a run uses your plan or a paid API key

**What it fixes**: Scripts bill the API while you believe the subscription covers them.

**In Czech**: Exportovaný API klíč v neinteraktivních bězích přebije účet: ANTHROPIC_API_KEY, CODEX_API_KEY i MISTRAL_API_KEY.

**Why it works**: claude -p always uses ANTHROPIC_API_KEY when present, codex exec gives CODEX_API_KEY precedence over saved logins, and vibe -p honors MISTRAL_API_KEY after a browser sign-in.

**Do this**

1. Check the three variables in the shell that runs scripts.
2. Use /status in Claude Code, codex login status (saved login only; it ignores CODEX_API_KEY), and /whoami in Vibe.
3. Unset keys where plan usage is intended.

```text
env | grep -o -E '^(ANTHROPIC|CODEX|OPENAI|MISTRAL)_API_KEY'
codex login status
```

**What it costs you**: No material trade-off beyond verification time was identified.

**How to verify it worked**: The command prints only variable names, never the keys.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
- [Codex source: auth manager.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/login/src/auth/manager.rs), tier A, accessed 2026-12-27
- [Codex source: login status (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/login.rs), tier A, accessed 2026-12-27
- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
