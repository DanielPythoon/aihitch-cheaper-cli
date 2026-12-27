# Start here: Claude Code, Codex and Mistral Vibe

> **Holiday limits (valid until 3 January 2027, 4pm PT)**
> - **Claude subscriptions:** from 21 December 2026 usage counts only half toward five-hour and weekly limits. Pro, Max, Ultra, Team and seat-based Enterprise, on web, desktop, mobile and Claude Code. The account or organization must have been created before 21 December 2026, 10am PT. Nothing to switch on.
> - **Not covered:** the API, usage credits, Bedrock, Claude Platform on AWS, Google Cloud, Microsoft Foundry, Free plans and some Enterprise types.
> - **API and turns:** we found no holiday offer for the API. `--max-turns` and `--max-budget-usd` work only with `-p` and set no limit unless you pass them; the budget can be overshot slightly.
> - **Codex, Mistral Vibe, Antigravity:** as of 27 December 2026 we found no official holiday offer.
>
> Source: [Holiday 2026 usage promotion](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion), checked 27 December 2026. This box expires after 3 January.

Five steps per CLI, the same control in all three, four recipes and rule files to copy. We did not measure savings for these steps; the order is our estimate of impact. Flags, defaults, model names and prices on this page are as of 27 December 2026.

## First five steps

### Claude Code

1. `/clear` between unrelated tasks. ([`cc-context-clear-unrelated`](tips/cc-context-clear-unrelated.md))
2. Sonnet for light, well-scoped tasks, Opus for complex multi-step work. ([`cc-routing-sonnet-default`](tips/cc-routing-sonnet-default.md))
3. Effort per task. ([`cc-reasoning-low-simple`](tips/cc-reasoning-low-simple.md))
4. Turn off nested subagents. ([`cc-delegation-spawn-depth`](tips/cc-delegation-spawn-depth.md))
5. Collapse rarely used skills. ([`cc-instructions-skill-overrides`](tips/cc-instructions-skill-overrides.md))

### Codex

1. Measure what you send with `codex debug prompt-input`. ([`codex-measure-prompt-input`](tips/codex-measure-prompt-input.md))
2. Low effort for routine work. ([`codex-reasoning-effort`](tips/codex-reasoning-effort.md))
3. Compact after the answer. ([`codex-context-post-turn-compact`](tips/codex-context-post-turn-compact.md))
4. Turn multi-agent off or cap it. ([`codex-delegation-disable-agents`](tips/codex-delegation-disable-agents.md))
5. Disable web search for local work. ([`codex-tools-web-search-disabled`](tips/codex-tools-web-search-disabled.md))

### Mistral Vibe

1. Add prices, or `--max-price` guards nothing. ([`vibe-budget-price-limit-needs-prices`](tips/vibe-budget-price-limit-needs-prices.md))
2. Thinking level per task. ([`vibe-reasoning-thinking-level`](tips/vibe-reasoning-thinking-level.md))
3. Lower the subagent limit from 32 to 3. ([`vibe-delegation-cap-subagents`](tips/vibe-delegation-cap-subagents.md))
4. `/context`, then `/compact` or `/clear`. ([`vibe-context-inspect-clear`](tips/vibe-context-inspect-clear.md))
5. Check who pays for `vibe -p`. ([`vibe-billing-headless-api-key`](tips/vibe-billing-headless-api-key.md))

## The same job in all three

| What | Claude Code | Codex | Mistral Vibe |
|---|---|---|---|
| Rules file | `CLAUDE.md` | `AGENTS.md` | `AGENTS.md` |
| What fills the context | `/context` | `codex debug prompt-input` | `/context` |
| Reasoning level | `/effort`, `--effort` | `model_reasoning_effort`, 0.180+ `--effort` | `/thinking`, `--thinking` |
| Model for one run | `--model` | `--model` | `--model` |
| Compaction and new task | `/compact`, `/clear` | `/compact`, `/clear` | `/compact`, `/clear` |
| Subagent limit | `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` | `[agents] max_concurrent_threads_per_session` | `max_concurrent_subagents` |
| Headless run | `claude -p` | `codex exec` | `vibe -p` |
| Price cap per run | `--max-budget-usd` (print mode only) | no such flag found in Codex 0.180 | `--max-price` (only for models with prices) |
| Usage record | `--output-format json` | `codex exec --json` | `--output-dir` |

## Recipes

### Long session

- `/compact` after each phase and say what must survive.
- Write decisions to `HANDOFF.md` ([`cross-handoff-file`](tips/cross-handoff-file.md)).
- Start a new task with `/clear`.
- In Vibe set the threshold on the model ([`vibe-context-compact-threshold`](tips/vibe-context-compact-threshold.md)), in Codex see [`codex-context-post-turn-compact`](tips/codex-context-post-turn-compact.md).

### Long build log

- Redirect to a file: `npm run build > build.log 2>&1; echo $?`.
- Read errors and the tail only: `grep -n -i error build.log | head` and `tail -n 40 build.log`.
- Cap tool output: [`cc-tools-bash-inline-cap`](tips/cc-tools-bash-inline-cap.md), [`codex-tools-output-token-limit`](tips/codex-tools-output-token-limit.md).

### Large repository

- Start with `rg` and `git log -S`, then read only the hits ([`cc-reading-targeted`](tips/cc-reading-targeted.md), [`codex-reading-skeleton`](tips/codex-reading-skeleton.md)).
- Split rules by folder ([`vibe-instructions-per-folder-agents`](tips/vibe-instructions-per-folder-agents.md), [`cc-instructions-path-rules`](tips/cc-instructions-path-rules.md)).
- Exclude foreign instructions ([`cc-instructions-exclude-claude-md`](tips/cc-instructions-exclude-claude-md.md)).

### CI

- Claude Code: `claude -p` with `--max-turns` and `--max-budget-usd`.
- Codex: `codex exec --ephemeral` with explicit effort; enforce the price cap outside the CLI.
- Vibe: [`vibe-budget-ci-limits`](tips/vibe-budget-ci-limits.md), `--trust` for your own repository, prices on models.
- Check which key pays for the run ([`cross-billing-check-auth`](tips/cross-billing-check-auth.md)).

## Ready-made rules

The common core is identical in all three. The Vibe config was checked in strict mode on 3.2.9 without a model call. Verify prices before use.

### Claude Code: `CLAUDE.md`

```markdown
# CLAUDE.md

## Spend less, stay correct
- One task per session. Write state to HANDOFF.md before /clear.
- Search first (rg, git log -S, git diff --stat), then read only the matching ranges.
- Send long command output to a file; read the exit code, errors and the tail.
- Do not read generated, vendored or lock files unless the task needs them.
- Delegate only independent read-only questions, at most 3, one level deep.
- Ask subagents for paths, line numbers and a conclusion, not file dumps.
- Do not switch model or reasoning level in the middle of a phase.
- Before saying done: run the project checks and report what was not verified.

## Claude Code
- Use Sonnet for light, well-scoped tasks; use Opus for complex multi-step work, design and hard diagnosis.
- After a finished phase use /compact with what must survive.
```

### Codex: `AGENTS.md`

```markdown
# AGENTS.md

## Spend less, stay correct
- One task per session. Write state to HANDOFF.md before /clear.
- Search first (rg, git log -S, git diff --stat), then read only the matching ranges.
- Send long command output to a file; read the exit code, errors and the tail.
- Do not read generated, vendored or lock files unless the task needs them.
- Delegate only independent read-only questions, at most 3, one level deep.
- Ask subagents for paths, line numbers and a conclusion, not file dumps.
- Do not switch model or reasoning level in the middle of a phase.
- Before saying done: run the project checks and report what was not verified.

## Codex
- Check what a change adds to the prompt with: codex debug prompt-input
- Raise reasoning effort only for diagnosis and design.
```

### Mistral Vibe: `AGENTS.md`

```markdown
# AGENTS.md

## Spend less, stay correct
- One task per session. Write state to HANDOFF.md before /clear.
- Search first (rg, git log -S, git diff --stat), then read only the matching ranges.
- Send long command output to a file; read the exit code, errors and the tail.
- Do not read generated, vendored or lock files unless the task needs them.
- Delegate only independent read-only questions, at most 3, one level deep.
- Ask subagents for paths, line numbers and a conclusion, not file dumps.
- Do not switch model or reasoning level in the middle of a phase.
- Before saying done: run the project checks and report what was not verified.

## Mistral Vibe
- Search with rg through the shell; there is no grep tool.
- Check /context before a long phase; use /compact between phases.
```

### Mistral Vibe: `config.toml`

```toml
# ~/.vibe/config.toml
max_subagents = 3
max_concurrent_subagents = 3
enable_connectors = false
output_limit_retries = 1

[session_logging]
generate_titles = false

# Prices and threshold of the model you use; check the current price list.
[[models]]
alias = "mistral-large-4-0"
input_price = 0.7
output_price = 2.1
cached_input_price = 0.07
auto_compact_threshold = 150000
```
