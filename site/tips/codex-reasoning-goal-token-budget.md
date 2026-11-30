---
id: codex-reasoning-goal-token-budget
tool: codex-cli
category: reasoning-budget
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0"
verified: 2026-11-30
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Dej cílům /goal strop tokenů"
---
# Give /goal a token ceiling

**What it fixes**: Long-running goals keep working, delegating, and re-reading context with no natural stop.

**In Czech**: [goals] max_goal_token_budget nastaví maximum i výchozí rozpočet tokenů pro nové cíle. Započítávají se i tokeny subagentů.

**Why it works**: Goals are a stable feature in 0.166.0. GoalsToml.max_goal_token_budget is validated against each goal's token_budget; goal accounting adds token deltas per turn, including descendant (subagent) usage. A goal that reaches its budget stops in a budget-limited state.

**Do this**

1. Measure how many tokens a typical goal of yours uses.
2. Set max_goal_token_budget a little above that.
3. Raise the budget for a specific goal only when you decide it is worth it.

```text
# ~/.codex/config.toml
[goals]
max_goal_token_budget = 400000
```

**What it costs you**: A goal that hits the budget leaves work unfinished; pick the number from measurements, not a guess.

**How to verify it worked**: Start a goal with a deliberately small budget and confirm it stops as budget-limited instead of continuing.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex source: config_toml.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/config/src/config_toml.rs), tier A, accessed 2026-11-30
- [Codex source: goal budget validation (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/ext/goal/src/api.rs), tier A, accessed 2026-11-30
