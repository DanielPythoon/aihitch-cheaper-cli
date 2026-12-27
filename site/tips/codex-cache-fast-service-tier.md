---
id: codex-cache-fast-service-tier
tool: codex-cli
category: cache-economics
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nezaměňuj rychlost za úsporu u service_tier a fast_mode"
---
# Separate speed from savings on service_tier and fast_mode

**What it fixes**: Leaving the fast tier selected, with service_tier = "fast" or /fast, makes everyday work burn plan capacity faster.

**In Czech**: Fast mode bere za rychlost víc kreditů či limitu tarifu; Standard je výchozí a levnější volba, když na čase nezáleží.

**Why it works**: service_tier or the /fast command selects the speed tier, and the CLI saves the choice. [features] fast_mode only enables the Fast controls (on by default) and does not select a tier. The higher rates apply to ChatGPT sign-in; on ChatGPT Business, Fast uses the Standard rate through 31 December 2026. As of 27 December 2026, Fast uses included usage at 2x to 2.5x the Standard rate. Ultrafast uses it at 6x (GPT-6.2 Astra and Sol) or 8x (GPT-6 Astra, GPT-6.1 Sol); with purchased credits GPT-6.2 Ultrafast costs 3x through 28 February 2027 and 6x from 1 March 2027.

**Do this**

1. Keep the default Standard tier for everyday work.
2. Treat Ultrafast as an exception for urgent turns and check the current multiplier first.
3. Use /fast only for time-critical interactive debugging, then repeat it to return to Standard.
4. Check that no config or profile sets service_tier = "fast" for batch and background jobs.

```text
# in a session: select Fast, repeat to return to Standard
/fast

# or remove the Fast controls, ~/.codex/config.toml
[features]
fast_mode = false
```

**What it costs you**: The standard tier answers more slowly than fast mode.

**How to verify it worked**: Compare /status credit use of comparable tasks on Standard and Fast.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex speed modes](https://learn.chatgpt.com/docs/agent-configuration/speed), tier A, accessed 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-12-27
