---
id: agy-users-ab-usage
tool: agy-cli
category: measurement
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Vlastní nastavení si porovnej přes agy -p \"/usage\""
---
# A/B your own settings with agy -p "/usage"

**What it fixes**: Advice from others depends on their version, model and repository.

**In Czech**: Od uživatelů: místo obecných rad si přečti kvótu před stejným úkolem a po něm.

**Why it works**: Users compare quota readings around a fixed task. The percentages are coarse and parallel sessions distort them.

**Do this**

1. Pick one small repeatable task.
2. Close other agy sessions.
3. Read the quota, run the task with one setting changed, read it again.

```text
agy -p "/usage" --output-format json
```

**What it costs you**: The test itself uses quota.

**How to verify it worked**: Repeat each variant at least twice and compare the difference, not one reading.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [antigravity-cli issue 1890: measuring quota with /usage](https://github.com/google-antigravity/antigravity-cli/issues/1890), tier B, accessed 2026-12-28
