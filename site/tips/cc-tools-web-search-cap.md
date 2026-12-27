---
id: cc-tools-web-search-cap
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav menší limit webového hledání"
---
# Set a smaller web search limit

**What it fixes**: A research fan-out can run dozens of searches whose results all land in context, far more than the answer needs.

**In Czech**: CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION sníží výchozí strop 200 hledání, který sdílí hlavní konverzace i subagenti.

**Why it works**: Every WebSearch result is input tokens. At the cap, further searches do nothing and Claude is told to continue with what it has, say so in its answer, and ask you to raise the limit if it needs more. It is not a fixed session budget: since v2.1.290 an interactive terminal session refills it at about 100 calls per hour, and with -p it applies per turn. The variable accepts any positive whole number.

**Do this**

1. Pick a cap that fits your usual research, for example 20.
2. Set it in the shell or in settings env.
3. Raise it for a single deep-research session instead of keeping 200 everywhere.
4. For no refill in an interactive session, set CLAUDE_CODE_WEB_SEARCH_REFILLS_PER_HOUR=0 (v2.1.290+).

```text
export CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION=20
// or ~/.claude/settings.json
{ "env": { "CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION": "20" } }
```

**What it costs you**: At the cap Claude answers from what it already found; time-sensitive questions may need a higher cap.

**How to verify it worked**: Ask for broad research with a cap of 3; Claude should stop searching and state that it hit the limit.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), tier A, accessed 2026-12-27
- [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference), tier A, accessed 2026-12-27
