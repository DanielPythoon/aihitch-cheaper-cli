---
id: codex-instructions-skill-catalog-budget
tool: codex-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.174.0+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Zastropuj katalog skillů"
---
# Cap the skill catalog

**What it fixes**: Many installed skills put their descriptions into every request.

**In Czech**: [skills] max_context_tokens omezí seznam dostupných skillů. Výchozí je 2 % kontextového okna.

**Why it works**: The catalog is trimmed to the token cap; a set value is itself capped at 10,000.

**Do this**

1. Set a small cap.
2. Measure with codex debug prompt-input.
3. Uninstall skills you never use.

```text
[skills]
max_context_tokens = 1000
```

**What it costs you**: Trimmed descriptions make Codex pick skills less reliably.

**How to verify it worked**: Compare codex debug prompt-input | wc -c before and after.

**Savings evidence**: unquantified; On 0.174.0 with 12 test skills, a cap of 100 tokens shrank the rendered input by about 6,000 bytes.

**Quality gate**: not_applicable

**Sources**

- [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json), tier A, accessed 2026-12-27
