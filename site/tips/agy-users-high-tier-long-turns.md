---
id: agy-users-high-tier-long-turns
tool: agy-cli
category: model-routing
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Nejvyšší tier nech na krátké a těžké tahy"
---
# Keep the highest tier for short, hard turns

**What it fixes**: A long autonomous turn on the strongest tier can cost several times more quota than expected.

**In Czech**: Od uživatelů: podle příspěvku na fóru ztrácí nejsilnější model cache během dlouhých tahů.

**Why it works**: The same telemetry report measured an average cache hit rate of 87.6% on gemini-4-carbon-high, falling to 34.8% in a long run, against 96.6% on neon-medium and 99.5% on hydrogen-high, and estimated a 5.5x cost for that run. Google may have fixed it since.

**Do this**

1. Plan with the strong model, then implement with a lighter one.
2. Split long work into shorter turns.
3. Check /usage after the first long run before you repeat it.

```text
agy models
/usage
```

**What it costs you**: A lighter model can need rework.

**How to verify it worked**: Run the same task on two tiers and compare the quota drop in /usage.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [Google AI Developers Forum: cache telemetry report](https://discuss.ai.google.dev/t/telemetry-bug-report-why-antigravity-weekly-quotas-burn-so-fast-gemini-4-carbon-high-mid-turn-cache-collapse-5-5x-cost-5-min-implicit-cache-cliff/202768), tier B, accessed 2026-12-28
