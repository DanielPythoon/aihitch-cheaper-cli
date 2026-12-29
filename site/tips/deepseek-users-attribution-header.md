---
id: deepseek-users-attribution-header
tool: deepseek
category: cache-economics
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Při napojení Claude Code na bránu nastav CLAUDE_CODE_ATTRIBUTION_HEADER=0"
---
# Set CLAUDE_CODE_ATTRIBUTION_HEADER=0 when Claude Code talks to a gateway

**What it fixes**: With a custom base URL every request may miss the cache although the conversation did not change.

**In Czech**: Od uživatelů: proměnlivý otisk na začátku system promptu může rozbít cache prefixu.

**Why it works**: Claude Code puts an attribution block with the client version and a prompt fingerprint at the start of the system prompt. Setting the variable to 0 omits it. The effect on DeepSeek was not measured here.

**Do this**

1. Set the variable in the same shell as the DeepSeek variables.
2. Send two related requests.
3. Compare cache hit and miss tokens on the DeepSeek usage page.

```text
export CLAUDE_CODE_ATTRIBUTION_HEADER=0
```

**What it costs you**: The provider no longer sees the client version.

**How to verify it worked**: The cache hit share rises on the second request. If it was already high, nothing changes.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [claude-code issue 50085: attribution header and caching](https://github.com/anthropics/claude-code/issues/50085), tier B, accessed 2026-12-28
- [DeepSeek API docs: Context caching](https://api-docs.deepseek.com/guides/kv_cache), tier A, accessed 2026-12-28
