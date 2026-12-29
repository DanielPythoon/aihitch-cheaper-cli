---
id: opencode-cache-warming-cost
tool: opencode
category: cache-economics
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zahřívání cache ber jako placený požadavek"
---
# Treat cache warming as a paid request

**What it fixes**: A keep-alive switched on blindly bills while you are away.

**In Czech**: Zahřívání posílá skutečné požadavky před vypršením cache; delší TTL zdražuje zápis.

**Why it works**: Warming requests consume tokens and count against rate limits. For Anthropic a one-hour cache write is priced at twice the input price and a five-minute one at 1.25 times (read 2026-12-28).

**Do this**

1. Leave warming off unless you return within its window.
2. Consider a longer TTL instead.

```text
{
  "warming": false
}
```

**What it costs you**: After a pause the first request pays for the whole prefix again.

**How to verify it worked**: Watch cache tokens in opencode stats --cost.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode cache warming](https://opencode.ai/docs/warming), tier A, accessed 2026-12-28
- [OpenCode models](https://opencode.ai/docs/models), tier A, accessed 2026-12-28
