---
id: copilot-configuration-data-sync
tool: copilot-cli
category: configuration
evidence: VERIFIED
applies_from: "Copilot CLI 1.0.129"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Rozhodni, co Copilot CLI nahrává a z čeho se učí"
---
# Decide what Copilot CLI uploads and trains on

**What it fixes**: Session history with code and paths leaves the machine without a conscious choice.

**In Czech**: Lokální session se ve výchozím stavu synchronizují do GitHub účtu; synchronizace, telemetrie a trénování mají samostatné přepínače.

**Why it works**: --sync-session=off or remoteExport false stops the upload (remote control turns it back on). --disable-client-telemetry stops client telemetry only. Since 24 April 2026 individual plans may have interaction data used for training unless disabled in account settings.

**Do this**

1. Set remoteExport to false.
2. Disable training on your data in the Copilot settings on github.com.
3. For private work consider your own model with COPILOT_OFFLINE=true.

```text
copilot --sync-session=off --disable-client-telemetry
```

**What it costs you**: No history across devices. Already uploaded sessions stay until you delete them.

**How to verify it worked**: Reload the settings page on github.com; a new session should not appear in your synced sessions.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Session data in Copilot](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/session-data), tier A, accessed 2026-12-28
- [GitHub Copilot CLI configuration directory](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference), tier A, accessed 2026-12-28
- [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), tier A, accessed 2026-12-28
- [Using your own LLM models in Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-llm-models), tier A, accessed 2026-12-28
- [Managing your Copilot policies](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies), tier A, accessed 2026-12-28
