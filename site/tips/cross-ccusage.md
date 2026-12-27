---
id: cross-ccusage
tool: cross-tool
category: measurement
evidence: VERIFIED
applies_from: "Current repository state accessed 2026-12-27"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Používej ccusage jako odhad, ne fakturu"
---
# Use ccusage as an estimator, not an invoice

**What it fixes**: Built-in views are good for one session but awkward for trend and team audits.

**In Czech**: Third-party nástroj umí agregovat Claude i Codex logy, cache fields a session; přehled 5hodinových bloků má jen pro Claude Code.

**Why it works**: ccusage parses local usage records and applies pricing tables; this is useful telemetry but not authoritative billing.

**Do this**

1. Pin and review the package before running it on sensitive logs.
2. Compare its model pricing table with current vendor pricing.
3. Label every dollar figure estimated.

```text
# replace VERSION with the release you reviewed
npx ccusage@VERSION claude daily
npx ccusage@VERSION codex daily
```

**What it costs you**: It is third-party software reading local logs.; Prices and log schemas can lag vendor changes.

**How to verify it worked**: Reconcile a sample run with native JSON usage and current official pricing.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [ccusage token and cost analyzer](https://github.com/ccusage/ccusage), tier B, accessed 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), tier A, accessed 2026-12-27
