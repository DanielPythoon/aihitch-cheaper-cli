---
id: agy-workflow-conversation-fail-fast
tool: agy-cli
category: workflow
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20"
verified: 2026-11-30
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Při navázání konverzace ve skriptu kontroluj exit kód"
---
# Check the exit code when a script resumes a conversation

**What it fixes**: A cron job that thinks it continues a conversation may start from scratch and rebuild the whole context.

**In Czech**: Od 1.5.20 neznámé ID v --conversation skončí nenulovým kódem. Dřív skript tiše platil za novou konverzaci.

**Why it works**: Headless runs (-p and --input-format stream-json) with an unknown --conversation ID now exit immediately with a conversation "<id>" not found error before creating a session. Older versions started a new conversation with exit code 0.

**Do this**

1. Upgrade to 1.5.20 or later.
2. Fail the job on a non-zero exit instead of retrying blindly.
3. Store the conversation ID next to the job.

```text
agy --conversation "$CONV_ID" -p "Continue the nightly report" || { echo "resume failed" >&2; exit 1; }
```

**What it costs you**: None for cost; scripts must handle the new failure path.

**How to verify it worked**: Run the command with a made-up ID and confirm a non-zero exit and the not found message.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-11-30
- [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless), tier A, accessed 2026-11-30
