---
id: codex-cache-fast-service-tier
tool: codex-cli
category: cache-economics
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0+"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nezaměňuj rychlost za úsporu u service_tier a fast_mode"
---
# Separate speed from savings on service_tier and fast_mode

**What it fixes**: Enabling fast_mode or service_tier = "fast" globally makes everyday vibe-coding burn plan capacity faster.

**In Czech**: Rychlé tiery vyměňují vyšší cenu či čerpání kreditů za latenci; běžný nebo flex tier drží jednotkovou cenu níž.

**Why it works**: service_tier and [features] fast_mode alter backend routing priority and billing/credit burn rate.

**Do this**

1. Keep fast_mode off in default profiles.
2. Use a dedicated fast-tier profile only for time-critical interactive debugging.
3. Use flex or standard service tiers for batch or background jobs where latency is secondary.

```text
# ~/.codex/config.toml
[features]
fast_mode = false
```

**What it costs you**: Standard and flex tiers respond slower under peak load.

**How to verify it worked**: Compare /status credit burn before and after disabling fast_mode on comparable tasks.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-11-29
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-11-29
