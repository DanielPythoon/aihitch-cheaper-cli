---
id: copilot-rules-instruction-files
tool: copilot-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zkontroluj všechny instrukční soubory, které Copilot načítá"
---
# Check every instruction file Copilot loads

**What it fixes**: A repository set up for several agents repeats the same rules in every request.

**In Czech**: Slučuje soubory Copilotu, AGENTS.md, CLAUDE.md i GEMINI.md, takže se posílají i duplicity.

**Why it works**: All listed locations are loaded together and merged, including .claude/rules. Rules scoped with paths or applyTo are delivered when a matching file is read or edited. The documentation pages we read give no size limit.

**Do this**

1. List the loaded files with /instructions.
2. Keep one source of shared rules and remove copies.
3. Scope language or folder rules with paths or applyTo.

```text
/instructions
# one run without any of them:
copilot --no-custom-instructions
```

**What it costs you**: Good instructions save exploration, so cutting too much can cost more than it saves.

**How to verify it worked**: Watch the Custom Instructions line in /context.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
- [Best practices for GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/cli-best-practices), tier A, accessed 2026-12-28
