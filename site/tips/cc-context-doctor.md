---
id: cc-context-doctor
tool: claude-code
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Na trvalý context bloat spusť doctor"
---
# Run doctor on persistent context bloat

**What it fixes**: Manual guessing misses configuration inherited from user and project scopes.

**In Czech**: /doctor umí najít nevyužité položky contextu a přerostlé instrukce.

**Why it works**: The diagnostic command inspects active configuration and context contributors.

**Do this**

1. Run /doctor from the project directory.
2. Review suggestions rather than applying them blindly.
3. Recheck /context after each change.

```text
/doctor
```

**What it costs you**: Diagnostics can suggest removing context that is operationally important; review every proposed change.

**How to verify it worked**: Confirm the warning disappears and a representative task remains correct.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-08-21
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-08-21
