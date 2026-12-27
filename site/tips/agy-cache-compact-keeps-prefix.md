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
title_cs: "Co /compact bere z cache"
---
# Know what /compact reuses from the cache

**What it fixes**: A compaction summary is itself a model request over the history, so it matters whether it can reuse the cache.

**In Czech**: Kompaktování zachová deklarace nástrojů, takže API modelu může znovu použít cacheovaný začátek promptu.

**Why it works**: Since 1.4.4, /compact and automatic compaction retain tool declarations on summarization requests so the model API reuses its cached prompt prefix. The changelog says nothing about later turns or how this compares with a new session.

**Do this**

1. Compact at phase boundaries; keep the facts you must not lose in a note or handoff file.
2. Start a new session when the task really changes.
3. Check /context before and after.

```text
/compact Continue with the next failing test
```

**What it costs you**: The summary is lossy; details that are not written down elsewhere can disappear.

**How to verify it worked**: Compare /context before and after compaction and confirm the facts you need survived.

**Savings evidence**: unquantified; Changelog states the cache reuse; the cache hit itself was not measured.

**Quality gate**: not_applicable

**Sources**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
- [Antigravity docs: Compact command](https://antigravity.google/docs/commands/compact), tier A, accessed 2026-12-27
