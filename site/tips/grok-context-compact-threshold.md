---
id: grok-context-compact-threshold
tool: grok-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Kompaktuj Grok dřív než na výchozích 85 procentech"
---
# Compact Grok earlier than the 85 percent default

**What it fixes**: Every turn carries the history, and waiting for 85 percent of a large window means many heavy turns.

**In Czech**: Na konci fáze použij /compact a u rostoucích session sniž auto_compact_threshold_percent.

**Why it works**: auto_compact_threshold_percent under [session] defaults to 85. /compact [context] compacts on demand, /new starts clean and /rewind returns to an earlier turn.

**Do this**

1. At a phase boundary run /compact and say what to keep.
2. Start a new session for unrelated work.
3. Lower the threshold only if long sessions are your pattern.

```text
# ~/.grok/config.toml
[session]
auto_compact_threshold_percent = 60
```

**What it costs you**: Earlier compaction can lose detail and forces re-reading.

**How to verify it worked**: Run /context after compaction and confirm the drop; check that the key constraints survived.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), tier A, accessed 2026-12-28
