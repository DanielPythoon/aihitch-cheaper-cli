---
id: agy-workflow-headless-and-usage
tool: agy-cli
category: measurement
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18 (agy usage needs 1.5.22+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sleduj /usage, /credits a skripty omez přes agy -p --print-timeout"
---
# Track /usage, /credits, and bound scripts with agy -p --print-timeout

**What it fixes**: Unbounded headless runs or unnoticed quota exhaustion interrupt work mid-task without structured output.

**In Czech**: Kvóty a kredity hlídej přes /usage a /credits a skriptované běhy agy -p ohranič pomocí --print-timeout a --json-schema.

**Why it works**: agy -p supports --output-format json|stream-json, --json-schema, and --print-timeout; /usage and /credits report live remaining limits. Since 1.5.22 the agy usage subcommand checks the quota from the shell without starting a conversation, with --json for scripts.

**Do this**

1. Check /usage and /credits before launching heavy multi-agent sessions.
2. In scripts, read the quota with agy usage --json (1.5.22+) before starting a heavy job.
3. For CI/scripts put the prompt right after -p (it takes the next argument as the prompt), then --output-format json and --print-timeout.
4. Separate personal Google Sign-In quotas from GEMINI_API_KEY / GCP billing in tests.

```text
agy -p 'List modified files and test risk' --output-format json --print-timeout 5m
```

**What it costs you**: Hitting --print-timeout cuts the answer short; JSON output then reports finished_reason print_timeout.

**How to verify it worked**: Verify JSON output validates against schema and exits cleanly within the timeout.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless), tier A, accessed 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-27
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
- [Antigravity docs: Plans](https://antigravity.google/docs/plans), tier A, accessed 2026-12-27
- [Antigravity pricing](https://antigravity.google/pricing), tier A, accessed 2026-12-27
