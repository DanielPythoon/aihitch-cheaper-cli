---
id: grok-reading-cursorignore-not-read
tool: grok-cli
category: reading-strategy
evidence: REPORTED
applies_from: "Grok Build 2.0.25 (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Přecházíš z Cursor CLI: .cursorignore se v terminálu nečte"
---
# Coming from Cursor CLI: .cursorignore is not read in the terminal

**What it fixes**: Files you assume are hidden can be searched and read.

**In Czech**: Cursor CLI je dnes součástí Grok Buildu a jeho terminálové rozhraní nečte .cursorignore ani .cursorindexingignore.

**Why it works**: The documentation calls both files Agents Window features. In the terminal, respect_gitignore (default false) makes search and read tools skip gitignored files, and a sandbox profile can deny paths.

**Do this**

1. Set respect_gitignore to true.
2. Put secrets into a sandbox deny list.
3. Search for a string from an ignored file to check.

```text
# ~/.grok/config.toml
[tools]
respect_gitignore = true
```

**What it costs you**: The agent cannot see ignored files it may need.

**How to verify it worked**: The agent does not find a string that exists only in a gitignored file.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build: ignore files](https://docs.grok.com/build/agents-window/reference/ignore-file), tier A, accessed 2026-12-28
- [Grok Build settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
- [Grok Build: what is new (merge of Grok CLI and agent CLI)](https://docs.grok.com/build/whats-new), tier A, accessed 2026-12-28
