---
id: gemini-rules-memory-and-tree
tool: gemini-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zkontroluj GEMINI.md a strom složek v prvním požadavku"
---
# Audit GEMINI.md and the directory tree in the first request

**What it fixes**: Every GEMINI.md found in the hierarchy is sent, plus a tree of the folder.

**In Czech**: /memory show vypíše vše spojené; context.includeDirectoryTree jde vypnout.

**Why it works**: The memory content is the concatenation of hierarchical files. includeDirectoryTree is true by default and adds the working directory tree to the initial request.

**Do this**

1. Run /memory show and delete what no longer applies.
2. Move rarely needed detail into files the agent reads on demand.
3. In a large repository try turning the tree off.

```text
{
  "context": { "includeDirectoryTree": false }
}
```

**What it costs you**: Without the tree the model may spend tool calls discovering the layout.

**How to verify it worked**: Start a fresh session and compare input tokens in /stats model.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Gemini CLI command reference](https://geminicli.com/docs/reference/commands/), tier A, accessed 2026-12-28
- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), tier A, accessed 2026-12-28
