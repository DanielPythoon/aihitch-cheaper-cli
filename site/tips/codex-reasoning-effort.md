---
id: codex-reasoning-effort
tool: codex-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Přizpůsob reasoning effort obtížnosti úkolu"
---
# Match reasoning effort to task difficulty

**What it fixes**: Maximum effort on routine work increases reasoning output without guaranteeing a better answer.

**In Czech**: Low měl v zaznamenaném lookupu menší output; před tvrzením o úspoře ověř kvalitu.

**Why it works**: model_reasoning_effort controls the model's reasoning budget and can be overridden per invocation.

**Do this**

1. Create a correctness rubric.
2. Benchmark low and your normal level on the same task.
3. Escalate only when low fails the rubric.

```text
codex exec -c model_reasoning_effort="low" --json 'YOUR FIXED TASK'
```

**What it costs you**: Hard architecture or debugging tasks may need higher effort.

**How to verify it worked**: Inspect turn.completed usage.reasoning_output_tokens and verify the answer.

**Savings evidence**: benchmarked; Three usage runs per effort on Codex CLI 0.149.0; low used 29.2% fewer median output tokens than max. The loop discarded those nine answer texts, so their quality gate is not auditable. A separate archived low-effort event sample answered correctly. No dollar conversion because the runs used subscription capacity.

**Quality gate**: incomplete: nine usage events survived, but their answer events did not; one separate low-effort sample passed

**Sources**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-08-21
- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), tier A, accessed 2026-08-21
