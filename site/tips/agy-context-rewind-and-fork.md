---
id: agy-context-rewind-and-fork
tool: agy-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Slepé uličky utni přes Esc, /rewind a /fork"
---
# Cut failed detours with Esc, /rewind, and /fork

**What it fixes**: Letting an agent keep debugging down a wrong path or summarizing failed attempts wastes both quota and future context accuracy.

**In Czech**: Zastav zacyklení včas přes Esc a slepou větev vrať přes /rewind, který vrátí i změny v souborech. /fork kopíruje jen konverzaci, ne soubory.

**Why it works**: /rewind rolls the conversation back and, in the CLI, also undoes file changes made after that point. Esc twice on an empty prompt can rewind the conversation and leave the files. /fork clones the conversation thread, not your Git checkout.

**Do this**

1. Press Esc immediately when agy starts scanning irrelevant directories.
2. After a failed approach use /rewind instead of /compact; first commit or copy any edits you want to keep.
3. Before a speculative refactor create a Git branch or worktree; /fork alone does not isolate files.

```text
# commit or copy the edits you want to keep first
/rewind
# Or branch the conversation (the files stay shared):
/fork
```

**What it costs you**: /rewind reverts file edits made after the chosen message.; Any useful finding from a rewound branch must be saved to a note before rewinding.

**How to verify it worked**: Inspect /context after /rewind to confirm abandoned tool traces are gone.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-27
- [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices), tier A, accessed 2026-12-27
- [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations), tier A, accessed 2026-12-27
