---
id: cc-reasoning-check-after-model-change
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.354+ (Opus 5.6, Sonnet 5.6)"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Po přechodu na nový model zkontroluj effort a okno"
---
# Check effort and compact window after a model upgrade

**What it fixes**: You expect your old low effort or 200K window and get the defaults of the new model.

**In Czech**: Uložený effort i okno autokompaktu se ukládají pro každý model, takže po přechodu na 5.6 platí výchozí hodnoty.

**Why it works**: Effort is saved under modelSettings per model, and user-level effortLevel is ignored for Opus 5.5, Sonnet 5.5 and newer. Their default effort is medium.

**Do this**

1. After a model change run /status, /effort and /autocompact.
2. Save the values again where you want them.

```text
/status
/effort
/autocompact
```

**What it costs you**: No material trade-off beyond verification time was identified.

**How to verify it worked**: Read the values the commands report and the modelSettings block of your settings.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-12-27
- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), tier A, accessed 2026-12-27
