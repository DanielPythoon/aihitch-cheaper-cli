---
id: agy-configuration-settings-per-job
tool: agy-cli
category: configuration
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Levné nastavení pro jednu úlohu přes --settings"
---
# Pin cheap settings per job with --settings

**What it fixes**: Scripts that edit the shared settings.json to use a cheaper model also change every interactive session.

**In Czech**: agy --settings přijme JSON nebo soubor s klíči settings.json jen pro tuto session a nikdy ho neuloží.

**Why it works**: --settings applies settings.json keys for one session without writing them. The orchestrator choice from /model is one of the keys it accepts, so a headless job that runs on Orchestrator can use a cheaper setup while your interactive default stays unchanged.

**Do this**

1. Copy the relevant keys from your settings.json into a job file.
2. Pass the file with --settings in the script.
3. Keep the shared settings.json for interactive work.

```text
agy --settings ./agy-job-settings.json -p "Summarize today's failing tests" --output-format json
```

**What it costs you**: Key names must match the settings.json schema; copy them from your own file instead of guessing.

**How to verify it worked**: Run the same settings file in an interactive session, check that the status line shows the expected model, then confirm settings.json is unchanged.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-27
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
