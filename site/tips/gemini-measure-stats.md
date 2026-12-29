---
id: gemini-measure-stats
tool: gemini-cli
category: measurement
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Tokeny a zásahy cache čti přes /stats"
---
# Read tokens and cache hits with /stats

**What it fixes**: Spend is invisible and a cache discount is assumed that may not apply.

**In Czech**: /stats model ukáže tokeny a kvótu po modelech; cachované tokeny uvidíš jen s API klíčem nebo Vertex AI.

**Why it works**: /stats covers the session. The caching page says that sign-in with a Google account does not support cached content creation, while API key and Vertex AI sign-ins do.

**Do this**

1. Run /stats model after a few turns.
2. Run /stats tools to see which tools are used.
3. Check the bill in Google Cloud or AI Studio.

```text
/stats model
/stats tools
```

**What it costs you**: Session scope only; the invoice is the authority.

**How to verify it worked**: The counts grow with each turn.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Gemini CLI command reference](https://geminicli.com/docs/reference/commands/), tier A, accessed 2026-12-28
- [Gemini CLI token caching](https://geminicli.com/docs/cli/token-caching/), tier A, accessed 2026-12-28
