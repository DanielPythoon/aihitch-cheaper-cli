---
id: gemini-context-compression
tool: gemini-cli
category: context-hygiene
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Komprimuj dřív, mezi úkoly maž"
---
# Compress earlier or clear between tasks

**What it fixes**: Old turns travel with every new request.

**In Czech**: /compress nahradí historii shrnutím; model.compressionThreshold posouvá automatický bod.

**Why it works**: Automatic compression triggers at a fraction of the context window set by model.compressionThreshold (default 0.5). /clear starts the history over.

**Do this**

1. Use /clear when the topic changes.
2. Use /compress after a finished phase.
3. Lower the threshold for routine work and restart.

```text
{
  "model": { "compressionThreshold": 0.3 }
}
```

**What it costs you**: A summary loses detail; 0.3 is an example, not a recommendation.

**How to verify it worked**: Compare /stats model before and after.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Gemini CLI command reference](https://geminicli.com/docs/reference/commands/), tier A, accessed 2026-12-28
- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), tier A, accessed 2026-12-28
