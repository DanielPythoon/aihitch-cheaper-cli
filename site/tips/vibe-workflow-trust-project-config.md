---
id: vibe-workflow-trust-project-config
tool: mistral-vibe
category: workflow
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: medium
origin: new
title_cs: "V CI přidej --trust, jinak se konfigurace projektu ignoruje"
---
# Pass --trust in CI or the project config is ignored

**What it fixes**: Limits and models that work on your machine silently do not apply on the CI runner.

**In Czech**: vibe -p se na důvěru neptá, takže .vibe/config.toml nedůvěryhodné složky i s úspornými pravidly nenačte.

**Why it works**: Project-local configuration loads only from trusted folders; --trust trusts the working directory for one invocation.

**Do this**

1. Add --trust to CI runs of your own repositories.
2. Never use it on code you do not trust: project hooks would run.

```text
vibe -p 'task' --trust --output-dir out
```

**What it costs you**: --trust on a foreign repository lets its hooks and config act.

**How to verify it worked**: Check the effective config in out/export.json.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
