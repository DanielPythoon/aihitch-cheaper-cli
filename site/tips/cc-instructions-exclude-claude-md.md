---
id: cc-instructions-exclude-claude-md
tool: claude-code
category: instruction-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 3 min
savings: unquantified
risk: low
origin: new
title_cs: "V monorepu vyřaď cizí CLAUDE.md"
---
# Exclude other teams' CLAUDE.md files in a monorepo

**What it fixes**: Instructions of unrelated packages load into your context.

**In Czech**: claudeMdExcludes přeskočí vyhovující soubory, takže cizí pravidla nevstoupí do prefixu.

**Why it works**: Patterns match absolute paths; managed policy files cannot be excluded.

**Do this**

1. Add patterns to .claude/settings.local.json or user settings.
2. Keep your own package files.

```text
{
  "claudeMdExcludes": ["**/other-team/**/CLAUDE.md"]
}
```

**What it costs you**: You may miss a shared convention from an excluded file.

**How to verify it worked**: Run /context and confirm the excluded files are not listed.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), tier A, accessed 2026-12-27
- [Manage Claude's memory](https://code.claude.com/docs/en/memory), tier A, accessed 2026-12-27
