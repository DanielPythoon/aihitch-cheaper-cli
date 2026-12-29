---
id: gemini-reading-geminiignore
tool: gemini-cli
category: reading-strategy
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Výstupy buildu drž stranou přes .geminiignore"
---
# Keep build output away with .geminiignore

**What it fixes**: An @ reference to a folder pulls generated files into the context.

**In Czech**: Cesty v .geminiignore přeskočí nástroje, které ho podporují, včetně odkazů přes @.

**Why it works**: The file uses gitignore-style patterns in the project root and is read at session start.

**Do this**

1. Create .geminiignore in the project root.
2. List build output, logs and dumps.
3. Restart the session.

```text
dist/
*.log
coverage/
```

**What it costs you**: It is not a security boundary; only tools that support it obey.

**How to verify it worked**: Reference a folder with @ and check that ignored files are missing.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Gemini CLI: ignoring files](https://geminicli.com/docs/cli/gemini-ignore/), tier A, accessed 2026-12-28
