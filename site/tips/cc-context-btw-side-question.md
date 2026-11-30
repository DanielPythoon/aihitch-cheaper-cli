---
id: cc-context-btw-side-question
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Verified on 2.1.238; minimum version not established"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vedlejší dotazy nenechávej v historii"
---
# Keep side questions out of history

**What it fixes**: A one-off explanation can pollute every later request in a long coding session.

**In Czech**: Pro jednorázové dotazy použij /btw, aby nenafukovaly hlavní konverzaci.

**Why it works**: The /btw command answers without adding the exchange to conversation history.

**Do this**

1. Use it for definitions, quick status checks, or a disposable explanation.
2. Keep decisions that affect implementation in the main thread.

```text
/btw What does this compiler diagnostic mean?
```

**What it costs you**: The answer is not durable session context.

**How to verify it worked**: Run /context before and after a side question and verify the main history did not grow from the exchange.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-08-21
