---
id: cc-workflow-disable-recap
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni rekapitulaci po návratu"
---
# Turn off the session recap

**What it fixes**: A recap you do not read is an extra background request.

**In Czech**: awaySummaryEnabled: false zruší jednořádkovou rekapitulaci po návratu k terminálu.

**Why it works**: The recap is on by default in interactive sessions and never shown with -p.

**Do this**

1. Set the key, or turn off Session recap in /config.

```text
{
  "awaySummaryEnabled": false
}
```

**What it costs you**: You reread the last messages yourself. The saving is small.

**How to verify it worked**: Leave the terminal for a few minutes and confirm no recap appears.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), tier A, accessed 2026-12-27
