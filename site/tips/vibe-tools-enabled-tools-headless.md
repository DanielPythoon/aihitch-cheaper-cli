---
id: vibe-tools-enabled-tools-headless
tool: mistral-vibe
category: tool-layer
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Neinteraktivním běhům dej jen potřebné nástroje"
---
# Give headless runs only the tools they need

**What it fixes**: A CI job carries the definitions of tools it never calls and may wander into them.

**In Czech**: V headless režimu --enabled-tools vypne všechny ostatní nástroje.

**Why it works**: The flag is repeatable; --disabled-tools removes further tools after it.

**Do this**

1. Name the tools the job needs.
2. Test the job once, then keep the list in the script.

```text
vibe -p 'run tests and fix failures' --trust --enabled-tools bash --enabled-tools read_file --enabled-tools edit
```

**What it costs you**: A missing tool makes the run fail or work around it.

**How to verify it worked**: Read the effective config in export.json.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), tier A, accessed 2026-12-27
