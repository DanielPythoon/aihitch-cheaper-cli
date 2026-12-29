---
id: grok-users-price-band-compaction
tool: grok-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Při účtování přes API kompaktuj před pásmem nad 200 tisíc"
---
# On API billing, compact before the 200K price band

**What it fixes**: Long sessions can cross into the higher price band without any visible signal.

**In Czech**: Od uživatelů: jeden projekt zastropoval kontext Groku u 190 tisíc, když session narostly přes 400 tisíc.

**Why it works**: The API price listed for grok-4.7 applies to prompts under 200k tokens. A project using Grok through another harness lowered its usable input to 190,000 for that reason. A user also suspects the 500k window drains subscription quota faster; that is a hypothesis.

**Do this**

1. Watch /context in long sessions.
2. Lower auto_compact_threshold_percent so compaction starts below 200k.
3. Start a new session for a new task.

```text
# ~/.grok/config.toml, for a 500k window
[session]
auto_compact_threshold_percent = 35
```

**What it costs you**: Earlier compaction loses detail.

**How to verify it worked**: Run /context in a long session and check that it stays under 200k.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [aidevops issue 34538: compaction before the price band](https://github.com/marcusquinn/aidevops/issues/34538), tier B, accessed 2026-12-28
- [Hacker News: context window and quota](https://news.ycombinator.com/item?id=49790588), tier B, accessed 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
