---
id: cc-tools-bash-inline-cap
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332 (setting needs 2.1.261+)"
verified: 2026-11-30
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Sniž inline limit výstupu Bashe, zbytek počká v souboru"
---
# Lower the inline Bash output cap; the rest waits in a file

**What it fixes**: Verbose builds, installs, and listings that succeed still put up to 30,000 characters into context, and every later turn re-reads them.

**In Czech**: bashOutputMaxChars pod výchozí hranicí 30 000 znaků pošle dlouhý úspěšný výstup do souboru s krátkým náhledem. Claude ho otevře, jen když ho potřebuje.

**Why it works**: Successful Bash output above the inline ceiling is saved to a session file; Claude gets the path plus a preview of up to 2,000 characters and can read or search the file on demand. bashOutputMaxChars (v2.1.261+) sets that ceiling, clamped to 4,000 to 128,000 characters, and makes Claude Code ignore BASH_MAX_OUTPUT_LENGTH. Nothing is lost: the full output stays in the file.

**Do this**

1. Set bashOutputMaxChars to about 8000 in user or project settings.
2. Keep your usual habit of filtering noisy commands; the cap is a safety net, not a filter.
3. Raise it per project if Claude keeps opening the saved file for the same command.

```text
// ~/.claude/settings.json
{ "bashOutputMaxChars": 8000 }
```

**What it costs you**: When Claude does need the middle of the output it spends an extra Read or Grep turn.; Applies to successful commands only; failing output has its own 10,000-character excerpt.

**How to verify it worked**: Run a command that prints about 20,000 characters and succeeds; the tool result should show a file path and a short preview instead of the full text.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), tier A, accessed 2026-11-30
- [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference), tier A, accessed 2026-11-30
