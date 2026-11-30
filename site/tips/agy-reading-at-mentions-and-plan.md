---
id: agy-reading-at-mentions-and-plan
tool: agy-cli
category: reading-strategy
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před úpravou zuž záběr přes @ zmínky, --mode plan a /grill-me"
---
# Use @ mentions, --mode plan, and /grill-me before editing

**What it fixes**: Vague vibe-coding prompts force the agent to grep blindly across dozens of files and redo edits after misunderstandings.

**In Czech**: Nasměruj agy rovnou na cílové soubory přes @cesta a nejasnosti vyřeš v --mode plan nebo /grill-me dřív, než začne přepisovat kód.

**Why it works**: @ mentions inject exact files/folders up front; --mode plan and /grill-me lock requirements before write tools run.

**Do this**

1. Type @ to attach exact target files or folders in your first prompt.
2. Start ambiguous tasks with agy --mode plan or run /grill-me.
3. Switch out of plan mode only after the plan matches intent.

```text
agy --mode plan -i "@src/auth.ts Explain the session check and propose the smallest fix"
```

**What it costs you**: Extra planning turns add minor upfront cost on obvious one-line fixes.

**How to verify it worked**: Confirm the agent reads only the mentioned files before presenting a plan.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices), tier A, accessed 2026-11-29
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-11-29
- [Antigravity docs: Choose an execution mode](https://antigravity.google/docs/cli/modes), tier A, accessed 2026-11-29
