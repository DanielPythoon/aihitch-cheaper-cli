---
id: vibe-context-btw
tool: mistral-vibe
category: context-hygiene
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Vedlejší otázky polož přes /btw"
---
# Ask side questions with /btw

**What it fixes**: A quick clarification stays in the history and is paid for on every later turn.

**In Czech**: /btw odpoví na otázku ke konverzaci ve vlastním vlákně, nepřidá ji do hlavní historie.

**Why it works**: The command opens a separate thread for the side question.

**Do this**

1. Use /btw for explanations you do not need the agent to remember.
2. Ask in the main thread when the answer should shape the work.

```text
/btw why did you choose this approach?
```

**What it costs you**: The side question itself still costs tokens.

**How to verify it worked**: Check /context before and after the side question.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), tier A, accessed 2026-12-27
