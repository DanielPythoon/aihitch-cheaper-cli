---
id: agy-context-rewind-and-fork
tool: agy-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Slepé uličky utni přes Esc, /rewind a /fork"
---
# Cut failed detours with Esc, /rewind, and /fork

**What it fixes**: Letting an agent keep debugging down a wrong path or summarizing failed attempts wastes both quota and future context accuracy.

**In Czech**: Zastav zacyklení včas přes Esc, slepou větev vrať přes /rewind a riskantní experiment odděl pomocí /fork.

**Why it works**: /rewind restores an earlier turn state; /fork clones the thread so experimental attempts never pollute the main line.

**Do this**

1. Press Esc immediately when agy starts scanning irrelevant directories.
2. Use /rewind instead of /compact after a failed approach.
3. Use /fork before trying a speculative refactor.

```text
/rewind
# Or branch an alternative:
/fork
```

**What it costs you**: Any useful finding from a rewound branch must be saved to a note before rewinding.

**How to verify it worked**: Inspect /context after /rewind to confirm abandoned tool traces are gone.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-11-29
- [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices), tier A, accessed 2026-11-29
- [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations), tier A, accessed 2026-11-29
