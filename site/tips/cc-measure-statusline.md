---
id: cc-measure-statusline
tool: claude-code
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-08-21
effort: 10 min
savings: unquantified
risk: low
origin: seed
title_cs: "Dej context a cache do status line"
---
# Put context and cache signals in the status line

**What it fixes**: People discover runaway context only after a rate-limit warning or an invoice review.

**In Czech**: Lokální status line ukáže růst bez dalšího modelového turnu.

**Why it works**: Claude passes context, cache, cost, and rate-limit JSON to a local script; the script itself uses no API tokens.

**Do this**

1. Configure /statusline.
2. Display context percentage and cache reads.
3. Treat sudden jumps as a prompt to inspect /context.

```text
/statusline
```

**What it costs you**: A custom status script runs locally on updates and must not transmit its JSON to an untrusted service.

**How to verify it worked**: Confirm the bar updates after a turn and no extra model message appears in history.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Customize your status line](https://code.claude.com/docs/en/statusline), tier A, accessed 2026-08-21
