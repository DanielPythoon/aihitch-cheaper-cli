---
id: opencode-routing-subagent-models
tool: opencode
category: model-routing
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Agentům explore, title a compaction dej levnější model"
---
# Give explore, title and compaction a cheaper model

**What it fixes**: Search and housekeeping run on the expensive session model.

**In Czech**: Subagent bez vlastního modelu zdědí model rodičovské session.

**Why it works**: agents.<name>.model sets a model per agent. OpenCode writes compaction summaries with the session model unless you set one.

**Do this**

1. List model ids with opencode models.
2. Set a cheap model for explore first.
3. Judge the results before moving compaction.

```text
{
  "agents": {
    "explore": { "model": "provider/cheap-model" },
    "title": { "model": "provider/cheap-model" }
  }
}
```

**What it costs you**: Weaker search results or summaries; another model cannot reuse the session cache.

**How to verify it worked**: opencode stats --models shows the cheap model.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode agents](https://opencode.ai/docs/agents), tier A, accessed 2026-12-28
- [OpenCode compaction](https://opencode.ai/docs/compaction), tier A, accessed 2026-12-28
