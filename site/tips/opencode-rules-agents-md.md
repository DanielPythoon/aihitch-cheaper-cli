---
id: opencode-rules-agents-md
tool: opencode
category: instruction-layer
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Počítej s tím, že se jako náhrada načte CLAUDE.md"
---
# Know that CLAUDE.md is loaded as a fallback

**What it fixes**: Rules written for another agent are sent with every session.

**In Czech**: Kde chybí AGENTS.md, čte OpenCode CLAUDE.md, i ten globální.

**Why it works**: Global and parent AGENTS.md files load at start; nested ones load when that area is read. An environment variable skips every CLAUDE.md.

**Do this**

1. Keep a short root AGENTS.md.
2. Move area detail into nested files.
3. Turn the fallback off if it brings noise.

```text
opencode service set env OPENCODE_DISABLE_CLAUDE_CODE_PROMPT 1
opencode service restart
```

**What it costs you**: The agent loses whatever guidance only CLAUDE.md held.

**How to verify it worked**: Compare input tokens of the first turn.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode instructions](https://opencode.ai/docs/instructions), tier A, accessed 2026-12-28
