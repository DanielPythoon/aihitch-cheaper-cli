---
id: deepseek-users-reasoning-content-400
tool: deepseek
category: workflow
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Na chybu 400 s reasoning_content aktualizuj klienta"
---
# On reasoning_content 400 errors, update the client

**What it fixes**: The session fails mid-task with a 400 error after a tool call.

**In Czech**: Od uživatelů: starší routery a klienti zahazují text uvažování, který se u volání nástrojů musí posílat zpět.

**Why it works**: DeepSeek requires reasoning_content of earlier turns to be passed back when tools are used. Issues in claude-code-router and OpenCode describe clients that dropped it; fixes arrived in later versions, with some users still affected.

**Do this**

1. Update the client and its model list.
2. Start a new session.
3. If it persists, use the documented direct integration instead of a router.

```text
opencode models --refresh
```

**What it costs you**: A new session loses the cached prefix.

**How to verify it worked**: A task with several tool calls finishes without a 400 error.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [claude-code-router issue 1378: reasoning_content errors](https://github.com/musistudio/claude-code-router/issues/1378), tier B, accessed 2026-12-28
- [opencode issue 24190: reasoning_content errors](https://github.com/anomalyco/opencode/issues/24190), tier B, accessed 2026-12-28
- [DeepSeek API docs: Thinking mode](https://api-docs.deepseek.com/guides/thinking_mode), tier A, accessed 2026-12-28
