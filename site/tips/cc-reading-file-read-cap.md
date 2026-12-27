---
id: cc-reading-file-read-cap
tool: claude-code
category: reading-strategy
evidence: REPORTED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zmenši limit tokenů na jedno čtení velkých souborů"
---
# Shrink the per-read token limit for big files

**What it fixes**: One Read of a large generated or vendored file can add up to 25,000 tokens that the rest of the session carries.

**In Czech**: CLAUDE_CODE_FILE_READ_MAX_OUTPUT_TOKENS pod výchozími 25 000 tokeny přiměje Clauda číst velké soubory po částech, ne celé najednou.

**Why it works**: A single Read is limited to a default of at least 25,000 tokens, or the value of this variable, and Claude reads larger files in pages with offset and limit. A lower cap pushes it to read only the pages it needs.

**Do this**

1. Use it in repositories with large generated, data, or log files.
2. Start around 10000 and watch whether tasks need many extra read turns.
3. Pair it with targeted reading (grep first, then a range).

```text
export CLAUDE_CODE_FILE_READ_MAX_OUTPUT_TOKENS=10000
```

**What it costs you**: More, smaller reads can cost extra turns when Claude really needs the whole file.; A read with allow_large can still exceed the cap when context has room.

**How to verify it worked**: Ask Claude about one function in a very large file and check the Read calls use offset and limit instead of one full read.

**Savings evidence**: unquantified; Documented mechanism; the effect on 2.1.332 was not run locally, and an older issue reported the Read tool ignoring the variable.

**Quality gate**: not_applicable

**Sources**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
- [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference), tier A, accessed 2026-12-27
