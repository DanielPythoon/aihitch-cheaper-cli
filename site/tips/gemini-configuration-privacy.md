---
id: gemini-configuration-privacy
tool: gemini-cli
category: configuration
evidence: VERIFIED
applies_from: "Gemini CLI 0.59.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni statistiky použití a zakaž režim YOLO"
---
# Turn off usage statistics and block YOLO mode

**What it fixes**: Statistics are collected without a choice and one flag can approve every command.

**In Czech**: privacy.usageStatisticsEnabled je ve výchozím stavu zapnuté; security.disableYoloMode zakáže schvalování všeho.

**Why it works**: usageStatisticsEnabled defaults to true. Telemetry export is off by default, but logPrompts is true once you turn it on. --sandbox runs tools in a sandbox.

**Do this**

1. Set the two keys in ~/.gemini/settings.json.
2. If you export telemetry, set logPrompts to false.
3. Use --sandbox for unfamiliar code.

```text
{
  "privacy": { "usageStatisticsEnabled": false },
  "security": { "disableYoloMode": true }
}
```

**What it costs you**: Prompts still go to the model provider; this only limits statistics and approvals.

**How to verify it worked**: After a restart, gemini --yolo is refused.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Gemini CLI configuration reference](https://geminicli.com/docs/reference/configuration/), tier A, accessed 2026-12-28
