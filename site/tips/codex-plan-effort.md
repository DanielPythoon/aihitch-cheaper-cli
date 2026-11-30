---
id: codex-plan-effort
tool: codex-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Odděl effort pro plán od effortu pro exekuci"
---
# Separate planning effort from execution effort

**What it fixes**: One global high setting overspends on mechanical execution after the hard decisions are resolved.

**In Czech**: Codex má samostatný klíč plan_mode_reasoning_effort, takže plán nemusí vnucovat stejný budget každému implementačnímu turnu.

**Why it works**: Plan and default reasoning budgets are separate documented configuration keys.

**Do this**

1. Set ordinary execution effort first.
2. Set plan-mode effort one step higher only for complex work.
3. Measure both phases together.

```text
model_reasoning_effort = "low"
plan_mode_reasoning_effort = "medium"
```

**What it costs you**: A weak plan can create expensive rework.

**How to verify it worked**: Open plan mode and a normal task; confirm the selected effort in each session surface and usage record.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-08-21
