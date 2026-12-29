---
id: grok-instructions-inspect-rules
tool: grok-cli
category: instruction-layer
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Přes grok inspect zkontroluj, které soubory s pravidly Grok načítá"
---
# Audit which rule files Grok loads with grok inspect

**What it fixes**: A repository used by several agents can feed Grok overlapping or very long instructions in every session.

**In Czech**: Grok načítá AGENTS.md, CLAUDE.md i složky s pravidly celé a bez limitu velikosti.

**Why it works**: In each directory from the repo root to the working directory Grok reads AGENTS.md and CLAUDE.md variants plus .grok/rules/*.md, and reads .claude/rules and .cursor/rules for compatibility. Files load in full. grok inspect lists each file with an approximate token count.

**Do this**

1. Run grok inspect in the project root.
2. Remove duplicated text between AGENTS.md and CLAUDE.md.
3. Move details to nested AGENTS.md files or to documents the agent reads on demand.

```text
grok inspect
```

**What it costs you**: Shorter shared rules affect the other agents that read the same files.

**How to verify it worked**: The listed token counts drop after the cleanup and the build and test commands are still followed.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: Project rules](https://docs.grok.com/build/features/project-rules), tier A, accessed 2026-12-28
- [Grok Build docs: CLI reference](https://docs.grok.com/build/cli/reference), tier A, accessed 2026-12-28
