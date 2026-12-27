---
id: vibe-instructions-per-folder-agents
tool: mistral-vibe
category: instruction-layer
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 15 min
savings: unquantified
risk: low
origin: new
title_cs: "AGENTS.md rozděl po složkách"
---
# Split AGENTS.md by folder

**What it fixes**: One large root file is paid for on every turn although most rules concern one package.

**In Czech**: Soubory v podsložkách se načtou až při čtení souboru pod nimi. Kořenový a ~/.vibe/AGENTS.md se načtou na začátku.

**Why it works**: Vibe injects AGENTS.md files between the read file and the project root; one read brings in at most 1 MiB of them.

**Do this**

1. Keep shared facts in the root file.
2. Move package rules next to the package.
3. Cut duplicates.

```text
AGENTS.md
packages/api/AGENTS.md
packages/web/AGENTS.md
```

**What it costs you**: A rule in a subfolder is not known before a file there is read.

**How to verify it worked**: Compare /context at session start and after reading a file in one package.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
