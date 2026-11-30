---
id: codex-tools-output-limit-and-web
tool: codex-cli
category: tool-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0+"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Omez tool_output_token_limit a nech web_search v režimu cached"
---
# Cap tool_output_token_limit and keep web_search cached

**What it fixes**: A single verbose test log or repeated live web fetch can consume tens of thousands of cached/input tokens on every subsequent turn.

**In Czech**: Zastropuj přerostlé výstupy nástrojů dřív, než zahltí okno, a používej cached vyhledávání místo živého webu.

**Why it works**: tool_output_token_limit caps stored per-tool output; web_search = "cached" prefers cached search over live fetches.

**Do this**

1. Set tool_output_token_limit conservatively in ~/.codex/config.toml.
2. Keep web_search = "cached" unless you explicitly pass --search for fresh web data.
3. Write full command logs to /tmp and read only failing lines.

```text
# ~/.codex/config.toml
tool_output_token_limit = 8000
web_search = "cached"
```

**What it costs you**: Low tool_output_token_limit can hide tail errors unless tests redirect full logs to a file.

**How to verify it worked**: Run codex --strict-config to validate keys and confirm verbose tool output truncates cleanly.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-11-29
- [Codex basic configuration](https://learn.chatgpt.com/docs/config-file/config-basic), tier A, accessed 2026-11-29
