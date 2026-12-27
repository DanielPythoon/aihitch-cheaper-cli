---
id: vibe-cost-output-retries
tool: mistral-vibe
category: cost-guardrails
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Hlídej opakování po uříznutých odpovědích"
---
# Watch retries after truncated answers

**What it fixes**: A too small output cap can bill the same long answer seven times.

**In Czech**: Odpověď uříznutá na limitu výstupu se zahodí a vyžádá znovu, až output_limit_retries krát (výchozí 6).

**Why it works**: agent_max_output_tokens caps each request; 0 sends a cap only where the provider requires one. output_limit_retries = 0 ends the turn on the first cut.

**Do this**

1. Do not set agent_max_output_tokens too low.
2. Lower output_limit_retries to 1 or 2 in CI.
3. Ask for smaller files or patches instead of one huge answer.

```text
output_limit_retries = 1
# agent_max_output_tokens = 32000
```

**What it costs you**: Fewer retries fail some long edits that would have succeeded.

**How to verify it worked**: Read steps and the stop reason in export.json; outcome length means the cap was hit.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md), tier A, accessed 2026-12-27
