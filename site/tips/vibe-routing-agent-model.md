---
id: vibe-routing-agent-model
tool: mistral-vibe
category: model-routing
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.5+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Levnější model a úroveň připni v souboru agenta"
---
# Pin a cheaper model and level in an agent file

**What it fixes**: Delegated searches run on the same expensive model as the main task.

**In Czech**: Soubor agenta umí nastavit active_model i thinking, takže rutina a subagenti nedědí model session.

**Why it works**: A custom subagent runs on the session model unless its file sets active_model to an alias from [[models]]. thinking requires active_model next to it. Agent files can set this since 3.2.5.

**Do this**

1. Define the cheaper model in [[models]].
2. Set active_model and thinking in the agent file.
3. Keep an unrestricted agent for hard work.

```text
# ~/.vibe/agents/locator.toml
agent_type = "subagent"
description = "Finds files and symbols. Returns paths and line numbers only."
active_model = "<cheaper-model-alias>"
thinking = "low"
enabled_tools = ["bash", "read_file"]
```

**What it costs you**: A weaker model can miss unusually named code.; An unknown alias rejects the whole agent file.

**How to verify it worked**: Run a delegated search with --output-dir and check the model and cost of the subagent row in export.json.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md), tier A, accessed 2026-12-27
