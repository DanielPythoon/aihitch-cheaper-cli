---
id: deepseek-budget-off-peak
tool: deepseek
category: cost-guardrails
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Velké úlohy na DeepSeeku pouštěj mimo špičku"
---
# Schedule large DeepSeek jobs outside peak hours

**What it fixes**: The same batch job costs twice as much if it starts during peak hours.

**In Czech**: Ceny mimo špičku jsou poloviční oproti špičkovým.

**Why it works**: According to the pricing page read on 2026-12-28, peak hours are 01:00 to 04:00 and 06:00 to 10:00 UTC, Monday to Friday, excluding Chinese public holidays. All other time is off-peak.

**Do this**

1. Check the current hours on the pricing page.
2. Convert to your time zone: in Central European winter time peak is 02:00 to 05:00 and 07:00 to 11:00.
3. Start batch refactors, test generation and indexing outside those windows.

```text
date -u +'%a %H:%M UTC'
```

**What it costs you**: Waiting delays the result; interactive work during the morning stays at peak price.

**How to verify it worked**: The usage export shows the job billed at the off-peak rate.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), tier A, accessed 2026-12-28
