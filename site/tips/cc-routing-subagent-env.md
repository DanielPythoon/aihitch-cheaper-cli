---
id: cc-routing-subagent-env
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: ">=2.1.196; FORCE semantics verified on 2.1.332"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: medium
origin: seed
title_cs: "Nastav strop modelu pro subagenty"
---
# Set a session-wide subagent ceiling

**What it fixes**: Editing every agent file is slow when one session needs uniformly cheap delegation.

**In Czech**: CLAUDE_CODE_SUBAGENT_MODEL dá delegované práci jeden dočasný default.

**Why it works**: CLAUDE_CODE_SUBAGENT_MODEL sets the subagent model; on 2.1.332 a per-call model parameter can still override it, while CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1 also overrides per-call and frontmatter model choices.

**Do this**

1. Export the variable only for the intended shell or command.
2. Use haiku for routine read-only work.
3. Add CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1 only when the ceiling must hold for every delegated call.
4. Unset both before complex delegated design or debugging.

```text
CLAUDE_CODE_SUBAGENT_MODEL=haiku claude
# hard ceiling, ignores per-call and frontmatter model:
CLAUDE_CODE_SUBAGENT_MODEL=haiku CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1 claude
```

**What it costs you**: It affects all eligible subagents in that process.; The FORCE variant silently defeats a stronger agent frontmatter choice, including for hard delegated work.

**How to verify it worked**: Ask a subagent to answer a fixed lookup and inspect the per-model usage record.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-11-29
- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-11-29
