---
id: grok-tools-bash-output-limit
tool: grok-cli
category: tool-layer
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Omez zachycený výstup shellu přes output_byte_limit"
---
# Cap captured shell output with output_byte_limit

**What it fixes**: A verbose test or build command can put a large block of text into the context that every later turn carries.

**In Czech**: Nižší strop brání tomu, aby dlouhé logy zaplnily okno.

**Why it works**: output_byte_limit under [toolset.bash] defaults to 20000 bytes of captured bash output.

**Do this**

1. Prefer quiet test flags and filtered output.
2. Lower the cap if logs still dominate the context.
3. Write full logs to a file and read only the failing part.

```text
# ~/.grok/config.toml
[toolset.bash]
output_byte_limit = 8000
```

**What it costs you**: Too low a cap hides the error you need and causes a rerun.

**How to verify it worked**: Run a noisy command and compare /context before and after with the old and the new limit.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
