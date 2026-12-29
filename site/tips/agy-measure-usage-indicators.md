---
id: agy-measure-usage-indicators
tool: agy-cli
category: measurement
evidence: REPORTED
applies_from: "Antigravity CLI 1.6.4"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zobraz kontext a kvótu přímo u promptu přes usageIndicators"
---
# Show context and quota next to the prompt with usageIndicators

**What it fixes**: Without a live indicator you find out about a full context or an empty quota only when work stops or compaction starts.

**In Czech**: Volitelné usageIndicators drží na očích zaplnění kontextu, zbývající kvótu a čas do obnovení.

**Why it works**: usageIndicators accepts "context" (context window use aligned with the auto-compaction ceiling), "quota" (remaining quota of the active model) and "reset" (time until it resets). It is empty by default.

**Do this**

1. Open /config and select Usage Indicators, or set the array in settings.json.
2. Turn on context first, then quota and reset.
3. Compact or finish the phase when the context percentage climbs.

```text
{
  "usageIndicators": ["context", "quota", "reset"]
}
```

**What it costs you**: The status area gets busier on narrow terminals.

**How to verify it worked**: The prompt area shows ctx with a percentage and the status line shows the quota bar.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-28
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-28
