---
id: agy-users-cache-pause
tool: agy-cli
category: cache-economics
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Velkou session v agy nenechávej stát"
---
# Do not leave a large agy session idle

**What it fixes**: Coming back to a big session after a break can re-read the whole context at uncached cost.

**In Czech**: Od uživatelů: podle jedněch zveřejněných měření klesne po 15 minutách pauzy zásah do cache na nulu.

**Why it works**: One user logged 3,060 call pairs: cache hit rate was 98% with under a minute between calls, 74% at 3 to 5 minutes, 39% at 5 to 8 minutes and 0% beyond 15 minutes. The figures were not independently confirmed.

**Do this**

1. Before a longer break, write the state and next step to a file.
2. After the break start a new conversation from that file.
3. Keep the current one when it is small.

```text
Write the current state, open problems and next step to HANDOFF.md.
```

**What it costs you**: A fresh conversation loses detail that was not written down.

**How to verify it worked**: Compare /usage for the first turn after a break with a turn in an active session.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [Google AI Developers Forum: cache telemetry report](https://discuss.ai.google.dev/t/telemetry-bug-report-why-antigravity-weekly-quotas-burn-so-fast-gemini-4-carbon-high-mid-turn-cache-collapse-5-5x-cost-5-min-implicit-cache-cliff/202768), tier B, accessed 2026-12-28
