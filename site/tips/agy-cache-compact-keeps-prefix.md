---
id: agy-cache-compact-keeps-prefix
tool: agy-cli
category: cache-economics
evidence: REPORTED
applies_from: "Antigravity CLI 1.5.20 (needs 1.4.4+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Místo nového vkládání kontextu použij /compact"
---
# Prefer /compact over a fresh paste of context

**What it fixes**: Users restart and paste context back in, paying for an uncached prefix, when compaction would keep it.

**In Czech**: Kompaktování zachová deklarace nástrojů, takže API modelu může znovu použít cacheovaný začátek promptu.

**Why it works**: Since 1.4.4, /compact and automatic compaction retain tool declarations on summarization requests so the model API reuses its cached prompt prefix. A fresh session with pasted context starts that prefix from zero.

**Do this**

1. Compact at phase boundaries; keep the facts you must not lose in a note or handoff file.
2. Start a new session only when the task really changes.
3. Check /context before and after.

```text
/compact Continue with the next failing test
```

**What it costs you**: The summary is lossy; details that are not written down elsewhere can disappear.

**How to verify it worked**: Compare /context before and after compaction and check that the next turn responds without a long cold start.

**Savings evidence**: unquantified; Changelog states the cache reuse; the cache hit itself was not measured.

**Quality gate**: not_applicable

**Sources**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
- [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations), tier A, accessed 2026-12-27
