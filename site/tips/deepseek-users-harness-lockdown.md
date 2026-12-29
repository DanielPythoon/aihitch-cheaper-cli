---
id: deepseek-users-harness-lockdown
tool: deepseek
category: configuration
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: community
title_cs: "DeepSeek Harness zamkni, než ho pustíš na skutečný kód"
---
# Lock down DeepSeek Harness before pointing it at real code

**What it fixes**: A developer preview can read more and send more than you assume.

**In Czech**: Od uživatelů: rozbor release candidate zjistil, že sandbox omezuje zápis, ne čtení ani síť.

**Why it works**: A security write-up of rc.6 reports that the sandbox limits writes only, that stdio MCP servers run outside it, and that any non-empty DSH_TELEMETRY_DISABLED turns the telemetry plugin off. Findings are version specific.

**Do this**

1. Set DSH_TELEMETRY_DISABLED before starting it.
2. Run it in a container or on a copy without credentials.
3. Read SAFETY.md for your version.

```text
export DSH_TELEMETRY_DISABLED=1
npx @deepseek-ai/dsh web
```

**What it costs you**: A container takes setup.

**How to verify it worked**: The environment variable is set in the shell that starts it and no credentials are reachable from the workspace.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [Magnus Hedemark: DeepSeek Harness before letting it run](https://magnus919.com/2026/08/deepseek-harness-what-i-found-before-i-let-it-run/), tier B, accessed 2026-12-28
