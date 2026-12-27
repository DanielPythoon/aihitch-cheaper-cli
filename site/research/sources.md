# Source ledger

Research completed and links rechecked on 2026-08-21 (Europe/Prague); sources for the cards added on 2026-11-29 are listed in their own section below. Product behavior was verified against Claude Code 2.1.238 and Codex CLI 0.149.0 where a local command could settle a naming or syntax question.

This ledger is a dated record: each section and row describes what a source showed on its access date, so versions, prices and model behaviour in older sections may no longer apply. The current state is in the cards, last checked on 2026-12-27.

## Evidence policy

- **Tier A:** vendor documentation, vendor pricing, vendor changelog/release behavior, or the locally installed CLI's help/config validation.
- **Tier B:** original research papers, maintained open-source repositories, vendor issue trackers, and attributable community experiments.
- **Tier C:** independent articles and secondary explainers. They can supply hypotheses, not configuration truth.
- **Tier D:** Czech/Slovak sources. No current, measured local field guide meeting the acceptance bar was found; this is a market gap, not permission to lower the evidence standard.

`VERIFIED` in `findings.json` means the mechanism, command, path, or measured result is supported by primary documentation or the preserved benchmark. It does not turn an unquantified recommendation into a guaranteed saving. `REPORTED` means an original source documents the behavior but this research did not independently reproduce the cost outcome. No unsupported candidate was promoted as `UNVERIFIED` guidance.

## Tier A — Claude and Anthropic

| Source | Accessed | Used for |
|---|---|---|
| [Manage costs effectively](https://code.claude.com/docs/en/costs) | 2026-08-21 | Billing distinctions, `/usage`, API-equivalent cost display, model routing, agent-team overhead, clearing/compaction, Tool Search, code-intelligence plugins, hooks, CLAUDE.md size, effort, background usage. |
| [Create custom subagents](https://code.claude.com/docs/en/sub-agents) | 2026-08-21 | Explore inheritance, Opus cap, agent frontmatter, tool allowlists, per-agent model and effort, `CLAUDE_CODE_SUBAGENT_MODEL` precedence, custom Explore override, agent isolation. |
| [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching) | 2026-08-21 | Cache invalidation from model/effort/fast-mode/tool changes, rewind versus compact, post-upgrade cold sessions, worktree scope, subscription/API/subagent TTLs. |
| [Prompt caching API guide](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 2026-08-21 | Five-minute and one-hour write multipliers, read discount, default API TTL, concurrent cold requests not sharing an unfinished write. |
| [Extend Claude with skills](https://code.claude.com/docs/en/skills) | 2026-08-21 | Skill bodies load on use and remain in context after invocation; moving procedures out of always-on memory. |
| [Manage Claude's memory](https://code.claude.com/docs/en/memory) | 2026-08-21 | CLAUDE.md loading, nested/path-specific guidance, imports, auto-memory limits, fewer-than-200-lines target. |
| [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp) | 2026-08-21 | Deferred MCP definitions, Tool Search defaults and thresholds, `ENABLE_TOOL_SEARCH=false`, `alwaysLoad`, description size behavior. |
| [Run Claude Code programmatically](https://code.claude.com/docs/en/headless) | 2026-08-21 | `claude -p`, JSON output, structured output, per-model usage, stdin limits. |
| [Output styles](https://code.claude.com/docs/en/output-styles) | 2026-08-21 | Built-in Concise style, session reset behavior, system-prompt effect. |
| [Customize your status line](https://code.claude.com/docs/en/statusline) | 2026-08-21 | Local/no-token status line, context, cost, cache, and rate-limit JSON fields. |
| [Interactive mode commands](https://code.claude.com/docs/en/commands) | 2026-08-21 | `/context`, `/compact`, `/clear`, `/usage`, `/cost`, `/autocompact`, `/btw`, `/rewind`, and `/doctor`. |
| [Configure models](https://code.claude.com/docs/en/model-config) | 2026-08-21 | Current model aliases, effort selection, and environment/config precedence. |
| [Prompt caching is everything](https://claude.com/blog/lessons-from-building-claude-code-prompt-caching-is-everything) | 2026-08-21 | Vendor engineering explanation of cache-safe compaction and stable-prefix economics. |

Local checks:

```text
claude --version        -> 2.1.238 at final verification
claude --help           -> --effort, --model, --mcp-config,
                           --strict-mcp-config, --output-format, --json-schema
```

The benchmark itself used Claude Code 2.1.237 on 2026-08-20, before the locally installed update was restarted.

Regional price context used only in the Czech guide:

| Source | Accessed | Used for |
|---|---|---|
| [Claude plans and pricing](https://claude.com/pricing) | 2026-08-21 | Current US list prices: Pro $20 monthly, Max from $100; taxes and regional checkout caveat. |
| [Where Claude is available](https://support.claude.com/en/articles/8461763-where-can-i-access-claude) | 2026-08-21 | Czechia is a supported location. |
| [ChatGPT supported countries](https://help.openai.com/cs-cz/articles/7947663-podporovan%C3%A9-zem%C4%9B-pro-chatgpt) | 2026-08-21 | Czechia is a supported ChatGPT country. |
| [CNB selected USD/CZK rates](https://www.cnb.cz/cs/financni-trhy/devizovy-trh/kurzy-devizoveho-trhu/kurzy-devizoveho-trhu/vybrane.html?do=31.12.2026&mena=USD&od=01.01.2026) | 2026-08-21 | Latest published anchor was 20.670 CZK/USD for 2026-08-20. Conversions exclude VAT, bank spread, and fees. |

## Tier A — Codex and OpenAI

| Source | Accessed | Used for |
|---|---|---|
| [Configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference) | 2026-08-21 | `~/.codex/config.toml`, project config, `model_reasoning_effort`, `plan_mode_reasoning_effort`, `model_auto_compact_token_limit`, scope, `[agents]` defaults/concurrency, project-document byte cap. |
| [Basic configuration](https://learn.chatgpt.com/docs/config-file/config-basic) | 2026-08-21 | Configuration precedence and trusted project configuration. |
| [Advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced) | 2026-08-21 | One-off `-c` TOML overrides and v2 profile files selected by `--profile`; removal of legacy profile tables since 0.134.0. |
| [AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | 2026-08-21 | Root-to-working-directory layering, closest-file precedence, and default 32 KiB combined limit. |
| [Non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode) | 2026-08-21 | `codex exec --json`, `turn.completed` usage fields, read-only sandbox, output schemas. |
| [Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) | 2026-08-21 | Parent inheritance, current role configuration, model/effort defaults, and concurrency. |
| [Codex pricing](https://learn.chatgpt.com/docs/pricing) | 2026-08-21 | Included ChatGPT plans versus API-key billing, current model tiers/credit rates, `/status`, and official advice on prompts, AGENTS.md, and MCP count. |

Local checks:

```text
codex --version         -> codex-cli 0.149.0
codex --help            -> -c/--config, -p/--profile
codex exec --help       -> --json, --output-schema, --sandbox,
                           --skip-git-repo-check, --strict-config
```

The OpenAI documentation skill was used for this portion so that configuration claims came from current official pages before community sources. It materially changed two seed claims: profiles are no longer `[profiles.name]` tables, and the compaction key is not `auto_compact_limit`.

## Tier B — issues, repositories, and research

| Source | Accessed | Evidence and limits |
|---|---|---|
| [anthropics/claude-code issue #72940](https://github.com/anthropics/claude-code/issues/72940) | 2026-08-21 | Contemporary report that Explore began inheriting the session model in 2.1.198 while docs lagged. Current docs now settle the behavior; the issue supplies chronology, not the final rule. |
| [ccusage/ccusage](https://github.com/ccusage/ccusage) | 2026-08-21 | Actively maintained third-party analyzer for Claude/Codex local records, cache fields, sessions, and blocks. Dollar output is an estimate and package/log access needs review. |
| [musistudio/claude-code-router](https://github.com/musistudio/claude-code-router) | 2026-08-21 | Demonstrates cross-provider routing and telemetry. It does not prove policy compliance, privacy, compatibility, or lower cost per correct result for a specific account. |
| [openai/codex issue #36664](https://github.com/openai/codex/issues/36664) | 2026-08-21 | Reported 5.9-hour long-session failure with 74 compactions and extensive rereads. Used only as a reported stop-condition case, never as a population rate. |
| [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161) | 2026-08-21 | 2,848 analyzed Claude Code runs, 103 tasks, seven repositories, three models. Cache traffic dominated reconstructed cost; one 38% raw tool-output reduction corresponded to 6.8% higher paired cost and worse correctness. Used to reject naive token-count optimization; percentages remain study-specific. |
| [Repository instructions and coding-agent efficiency](https://arxiv.org/abs/2601.20404) | 2026-08-21 | Ten repositories and 124 PRs; AGENTS.md presence associated with 28.64% lower median runtime and 16.58% lower output tokens with comparable completion. Quality was not exhaustively established; supports curated instructions, not arbitrary bloat. |
| [Configuration smells in coding-agent repositories](https://arxiv.org/abs/2606.15828) | 2026-08-21 | Study of 100 repositories reporting lint leakage, context bloat, and skill leakage. Reconciled with the preceding study: useful instructions save work, autogenerated or redundant instructions waste it. |

Community posts on Reddit, Hacker News, X, and GitHub were searched for current measured claims. A Reddit three-task comparison suggested a plan/handoff crossover around 600 changed lines, and several posts discussed effort switching and cache behavior. Those numbers were not promoted because the task samples were too small or current primary documentation gave a narrower, more reliable mechanism. X search produced no current attributable measurement that improved the guide. HN results were mostly 2025 anecdotes and were not used for numerical claims.

## Added 2026-11-29: Claude Code, Codex and Antigravity CLI

Sources behind the cards added on 2026-11-29. Local checks on that date: `claude --version` 2.1.332, `codex --version` 0.166.0 (release notes reviewed up to 0.172.0), `agy --version` 1.5.18 and `agy changelog`. The Antigravity documentation is a client-rendered site: on 2026-11-29 the pages were confirmed to answer HTTP 200, and option and command names were checked against the local `agy` 1.5.18 rather than against a saved copy of the page text.

### Claude and Anthropic

| Source | Tier | Accessed | Cited by |
|---|---|---|---|
| [Claude Code settings](https://code.claude.com/docs/en/settings) | A | 2026-11-29 | [`cc-context-background-spend`](../tips/cc-context-background-spend.md), [`cc-cache-main-ttl-1h`](../tips/cc-cache-main-ttl-1h.md) |
| [Hooks reference](https://code.claude.com/docs/en/hooks) | A | 2026-11-29 | [`cc-tools-hook-filter-tests`](../tips/cc-tools-hook-filter-tests.md) |
| [Interactive mode](https://code.claude.com/docs/en/interactive-mode) | A | 2026-11-29 | [`cc-context-compact-breakpoint`](../tips/cc-context-compact-breakpoint.md), [`cc-context-background-spend`](../tips/cc-context-background-spend.md) |
| [Speed up responses with fast mode](https://code.claude.com/docs/en/fast-mode) | A | 2026-11-29 | [`cc-cache-no-midsession-switch`](../tips/cc-cache-no-midsession-switch.md) |

### Codex and OpenAI

| Source | Tier | Accessed | Cited by |
|---|---|---|---|
| [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli) | A | 2026-11-29 | [`codex-workflow-oss-local`](../tips/codex-workflow-oss-local.md) |
| [Codex CLI releases](https://github.com/openai/codex/releases) | A | 2026-11-29 | [`codex-tools-lazy-mcp`](../tips/codex-tools-lazy-mcp.md), [`codex-workflow-worktree-exec-resume`](../tips/codex-workflow-worktree-exec-resume.md) |
| [Codex code review](https://learn.chatgpt.com/docs/code-review) | A | 2026-11-29 | [`codex-workflow-worktree-exec-resume`](../tips/codex-workflow-worktree-exec-resume.md) |
| [Codex worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees) | A | 2026-11-29 | [`codex-workflow-worktree-exec-resume`](../tips/codex-workflow-worktree-exec-resume.md) |

### Antigravity and Google

| Source | Tier | Accessed | Cited by |
|---|---|---|---|
| [Antigravity docs: Agent skills](https://antigravity.google/docs/skills) | A | 2026-11-29 | [`agy-instructions-rules-budget`](../tips/agy-instructions-rules-budget.md) |
| [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices) | A | 2026-11-29 | [`agy-context-inspect-and-compact`](../tips/agy-context-inspect-and-compact.md), [`agy-context-rewind-and-fork`](../tips/agy-context-rewind-and-fork.md), [`agy-reading-at-mentions-and-plan`](../tips/agy-reading-at-mentions-and-plan.md) |
| [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference) | A | 2026-11-29 | [`agy-routing-models-by-tier`](../tips/agy-routing-models-by-tier.md), [`agy-reasoning-effort-budget`](../tips/agy-reasoning-effort-budget.md), [`agy-context-inspect-and-compact`](../tips/agy-context-inspect-and-compact.md), [`agy-context-rewind-and-fork`](../tips/agy-context-rewind-and-fork.md), [`agy-tools-trim-mcp-and-hooks`](../tips/agy-tools-trim-mcp-and-hooks.md), [`agy-delegation-subagents-and-workflows`](../tips/agy-delegation-subagents-and-workflows.md), [`agy-workflow-headless-and-usage`](../tips/agy-workflow-headless-and-usage.md), [`agy-reading-at-mentions-and-plan`](../tips/agy-reading-at-mentions-and-plan.md) |
| [Antigravity docs: Choose a model](https://antigravity.google/docs/models) | A | 2026-11-29 | [`agy-routing-models-by-tier`](../tips/agy-routing-models-by-tier.md), [`agy-reasoning-effort-budget`](../tips/agy-reasoning-effort-budget.md) |
| [Antigravity docs: Choose an execution mode](https://antigravity.google/docs/cli/modes) | A | 2026-11-29 | [`agy-reading-at-mentions-and-plan`](../tips/agy-reading-at-mentions-and-plan.md) |
| [Antigravity docs: Custom subagents](https://antigravity.google/docs/subagents) | A | 2026-11-29 | [`agy-delegation-subagents-and-workflows`](../tips/agy-delegation-subagents-and-workflows.md) |
| [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless) | A | 2026-11-29 | [`agy-workflow-headless-and-usage`](../tips/agy-workflow-headless-and-usage.md) |
| [Antigravity docs: Hooks](https://antigravity.google/docs/hooks) | A | 2026-11-29 | [`agy-tools-trim-mcp-and-hooks`](../tips/agy-tools-trim-mcp-and-hooks.md) |
| [Antigravity docs: MCP](https://antigravity.google/docs/mcp) | A | 2026-11-29 | [`agy-tools-trim-mcp-and-hooks`](../tips/agy-tools-trim-mcp-and-hooks.md) |
| [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations) | A | 2026-11-29 | [`agy-context-inspect-and-compact`](../tips/agy-context-inspect-and-compact.md), [`agy-context-rewind-and-fork`](../tips/agy-context-rewind-and-fork.md) |
| [Antigravity docs: Rules](https://antigravity.google/docs/rules) | A | 2026-11-29 | [`agy-instructions-rules-budget`](../tips/agy-instructions-rules-budget.md) |
| [Antigravity docs: Swarm](https://antigravity.google/docs/swarm) | A | 2026-11-29 | [`agy-delegation-subagents-and-workflows`](../tips/agy-delegation-subagents-and-workflows.md) |
| [Antigravity pricing](https://antigravity.google/pricing) | A | 2026-11-29 | [`agy-routing-models-by-tier`](../tips/agy-routing-models-by-tier.md), [`agy-workflow-headless-and-usage`](../tips/agy-workflow-headless-and-usage.md) |
| [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md) | A | 2026-11-29 | [`agy-instructions-rules-budget`](../tips/agy-instructions-rules-budget.md) |

## Search coverage

The research query bank was run across official docs first, then GitHub/issues, Reddit, Hacker News, X, general web, and Czech/Slovak web. Query families included:

- `Claude Code reduce token cost`, `cheaper session tips`, model routing, Explore/Haiku inheritance, `CLAUDE_CODE_SUBAGENT_MODEL`.
- Prompt caching, cache TTL, cache invalidation, `/context`, `/usage`, `/cost`, `/compact` versus `/clear`, rewind, autocompact, and status line.
- CLAUDE.md size, skills, output styles, hooks, code intelligence, MCP bloat, Tool Search, plan mode, headless `-p`, ccusage, and routers.
- Codex token reduction, reasoning effort, plan effort, profiles, auto compaction, prompt caching, `codex exec`, AGENTS.md, MCP, subagents, and model tiers.
- Czech/Slovak equivalents of cheaper Claude Code, Codex CLI tokens, AI coding subscription cost, and prompt-cache guidance.

No Czech or Slovak source combined current CLI syntax, cache-aware accounting, repeated measurements, and quality controls. The Czech guide therefore adapts primary English sources to the local audience and keeps product terms such as cache, token, subagent, prompt, and reasoning effort in their familiar technical form.

## Contradictions resolved

### Explore model inheritance

Old documentation and articles said the built-in Explore agent used Haiku. Claude Code 2.1.198 changed it to inherit the session model; current docs confirm inheritance and document an Opus-only ceiling on the Claude API path. A project/user custom agent named Explore can override it. The guide states the date, version, and trade-off rather than presenting Haiku as a universal default.

### `CLAUDE_CODE_SUBAGENT_MODEL=inherit`

Before 2.1.196, setting `inherit` forced inheritance. Current docs say it is treated like an unset value. The guide uses `haiku` explicitly and dates the semantics. As of 2026-12-27 the variable is only a default: per-call and frontmatter models win unless `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (2.1.257+) is set.

### Codex profiles

Older snippets and the seed used `[profiles.fast]` in `~/.codex/config.toml`. Current official docs state that since 0.134.0, v2 profiles are separate `$CODEX_HOME/fast.config.toml` files selected with `--profile fast`. The legacy syntax is listed as an anti-pattern.

### Codex compaction setting

The seed used `auto_compact_limit` and proposed 150k–200k. Current reference documents `model_auto_compact_token_limit` plus `model_auto_compact_token_limit_scope`. No primary evidence supported one universal numerical optimum, so the guide shows the shape as an example and requires workload measurement.

### Small instruction files versus no instruction files

Official guidance and empirical work do not support deleting CLAUDE.md/AGENTS.md. They support keeping stable commands and non-obvious constraints while removing duplication, generated prose, and procedures that can load on demand. The recommendation is **high signal per always-on byte**, not zero bytes.

### Fewer tokens versus lower bill

Cache reads, cache writes, ordinary input, and output have different economics. The preserved M3 run lowered median cost while increasing reported context traffic; the 2026 observational paper similarly found a raw-output reducer increased paired cost. The guide therefore measures cost or plan capacity per correct result and publishes cache fields separately.

## Added 2026-11-30: deep corners

Sources behind the 22 cards added on 2026-11-30. Local checks on that date: `claude --version` 2.1.332, `codex --version` 0.166.0 (source read at tag `rust-v0.166.0`), `agy --version` 1.5.20, `git --version` 2.54.0. Claims that were checked and dropped are listed under the excluded claims below.

| Source | Tier | Accessed | Cited by |
|---|---|---|---|
| [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference) | A | 2026-11-30 | [`cc-tools-bash-inline-cap`](../tips/cc-tools-bash-inline-cap.md) |
| [Claude Code tools reference](https://code.claude.com/docs/en/tools-reference) | A | 2026-11-30 | [`cc-tools-bash-inline-cap`](../tips/cc-tools-bash-inline-cap.md), [`cc-tools-failing-output-to-file`](../tips/cc-tools-failing-output-to-file.md), [`cc-tools-web-search-cap`](../tips/cc-tools-web-search-cap.md), [`cc-reading-file-read-cap`](../tips/cc-reading-file-read-cap.md) |
| [Manage costs effectively](https://code.claude.com/docs/en/costs) | A | 2026-11-30 | [`cc-tools-failing-output-to-file`](../tips/cc-tools-failing-output-to-file.md) |
| [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference) | A | 2026-11-30 | [`cc-workflow-max-turns`](../tips/cc-workflow-max-turns.md), [`cc-cache-exclude-dynamic`](../tips/cc-cache-exclude-dynamic.md), [`cc-cache-system-prompt-snapshot`](../tips/cc-cache-system-prompt-snapshot.md), [`cc-tools-builtin-subset`](../tips/cc-tools-builtin-subset.md), [`cc-context-background-worktree`](../tips/cc-context-background-worktree.md) |
| [Claude Code cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging) | A | 2026-12-27 | [`cc-context-background-spend`](../tips/cc-context-background-spend.md) |
| [Claude Code worktrees](https://code.claude.com/docs/en/worktrees) | A | 2026-12-27 | [`cc-context-background-worktree`](../tips/cc-context-background-worktree.md) |
| [Claude Code agent view](https://code.claude.com/docs/en/agent-view) | A | 2026-12-27 | [`cc-context-background-worktree`](../tips/cc-context-background-worktree.md) |
| [Claude Code environment variables](https://code.claude.com/docs/en/env-vars) | A | 2026-11-30 | [`cc-workflow-max-turns`](../tips/cc-workflow-max-turns.md), [`cc-tools-web-search-cap`](../tips/cc-tools-web-search-cap.md), [`cc-reading-file-read-cap`](../tips/cc-reading-file-read-cap.md), [`cc-delegation-concurrent-subagents-env`](../tips/cc-delegation-concurrent-subagents-env.md) |
| [Create custom subagents](https://code.claude.com/docs/en/sub-agents) | A | 2026-11-30 | [`cc-delegation-concurrent-subagents-env`](../tips/cc-delegation-concurrent-subagents-env.md) |
| [Codex source: model_info.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/models-manager/src/model_info.rs) | A | 2026-11-30 | [`codex-tools-output-token-limit`](../tips/codex-tools-output-token-limit.md), [`codex-measure-debug-models`](../tips/codex-measure-debug-models.md) |
| [Codex source: config_toml.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/config/src/config_toml.rs) | A | 2026-11-30 | [`codex-tools-output-token-limit`](../tips/codex-tools-output-token-limit.md), [`codex-reasoning-goal-token-budget`](../tips/codex-reasoning-goal-token-budget.md), [`codex-tools-web-search-disabled`](../tips/codex-tools-web-search-disabled.md) |
| [Codex source: goal budget validation (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/ext/goal/src/api.rs) | A | 2026-11-30 | [`codex-reasoning-goal-token-budget`](../tips/codex-reasoning-goal-token-budget.md) |
| [Codex source: core config resolution (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/config/mod.rs) | A | 2026-11-30 | [`codex-tools-web-search-disabled`](../tips/codex-tools-web-search-disabled.md), [`codex-reasoning-rollout-budget`](../tips/codex-reasoning-rollout-budget.md) |
| [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli) | A | 2026-11-30 | [`codex-tools-web-search-disabled`](../tips/codex-tools-web-search-disabled.md), [`codex-measure-debug-models`](../tips/codex-measure-debug-models.md) |
| [Codex source: rollout_budget.rs (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/rollout_budget.rs) | A | 2026-11-30 | [`codex-reasoning-rollout-budget`](../tips/codex-reasoning-rollout-budget.md) |
| [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md) | A | 2026-11-30 | [`agy-routing-orchestrator-same-pair`](../tips/agy-routing-orchestrator-same-pair.md), [`agy-tools-preinvocation-turn-cap`](../tips/agy-tools-preinvocation-turn-cap.md), [`agy-workflow-conversation-fail-fast`](../tips/agy-workflow-conversation-fail-fast.md), [`agy-configuration-settings-per-job`](../tips/agy-configuration-settings-per-job.md), [`agy-cache-compact-keeps-prefix`](../tips/agy-cache-compact-keeps-prefix.md), [`agy-measure-headless-finished-reason`](../tips/agy-measure-headless-finished-reason.md) |
| [Antigravity docs: Choose a model](https://antigravity.google/docs/models) | A | 2026-11-30 | [`agy-routing-orchestrator-same-pair`](../tips/agy-routing-orchestrator-same-pair.md) |
| [Antigravity docs: Hooks](https://antigravity.google/docs/hooks) | A | 2026-11-30 | [`agy-tools-preinvocation-turn-cap`](../tips/agy-tools-preinvocation-turn-cap.md) |
| [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless) | A | 2026-11-30 | [`agy-workflow-conversation-fail-fast`](../tips/agy-workflow-conversation-fail-fast.md), [`agy-measure-headless-finished-reason`](../tips/agy-measure-headless-finished-reason.md) |
| [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference) | A | 2026-11-30 | [`agy-configuration-settings-per-job`](../tips/agy-configuration-settings-per-job.md) |
| [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations) | A | 2026-11-30 | [`agy-cache-compact-keeps-prefix`](../tips/agy-cache-compact-keeps-prefix.md) |
| [git-log documentation](https://git-scm.com/docs/git-log) | A | 2026-11-30 | [`cross-git-pickaxe-history`](../tips/cross-git-pickaxe-history.md) |
| [git-diff documentation](https://git-scm.com/docs/git-diff) | A | 2026-11-30 | [`cross-git-diff-stat-first`](../tips/cross-git-diff-stat-first.md) |
| [githooks documentation](https://git-scm.com/docs/githooks) | A | 2026-11-30 | [`cross-git-hooks-deterministic-gate`](../tips/cross-git-hooks-deterministic-gate.md) |
| [git-range-diff documentation](https://git-scm.com/docs/git-range-diff) | A | 2026-11-30 | [`cross-git-range-diff-rereview`](../tips/cross-git-range-diff-rereview.md) |
| [git-sparse-checkout documentation](https://git-scm.com/docs/git-sparse-checkout) | A | 2026-11-30 | [`cross-git-sparse-checkout-scope`](../tips/cross-git-sparse-checkout-scope.md) |

## Claims deliberately excluded

- A universal percentage saving from any tip.
- The claim that medium Codex effort always uses twice the tokens and high always uses three times.
- A universal 600-line plan/handoff crossover.
- A universal 150k–200k Codex compaction threshold.
- Any claim that a third-party router is automatically compliant, private, or cheaper.
- Converting subscription token telemetry into an incremental invoice charge.
- Any method that rotates accounts, bypasses limits, shares credentials, or otherwise circumvents vendor terms.
- Claude Code `CLAUDE_CODE_MAX_SUBAGENTS_PER_SESSION` and `CLAUDE_CODE_CONNECT_TIMEOUT_MS` as savings: both are documented as removed no-ops.
- Codex `model_verbosity = "low"` and `model_reasoning_summary = "none"` as savings: the shipped catalog already uses these defaults.
- Codex `model_auto_compact_token_limit_scope = "body_after_prefix"` as a saving: real key, but the direction of the cost effect is unmeasured.
- Antigravity CLI `conversations compact` and `clean` as token savings: the changelog describes disk use only.
- An Antigravity Stop hook returning `decision: "continue"` adds turns; it is a cost risk, not a saving.

## Sources checked on 2026-12-27

| Source | Tier | Cards |
|---|---|---|
| [Interactive mode commands](https://code.claude.com/docs/en/commands) | A | 1 |
| [Manage costs effectively](https://code.claude.com/docs/en/costs) | A | 5, [`cc-context-background-spend`](../tips/cc-context-background-spend.md) |
| [Claude Code environment variables](https://code.claude.com/docs/en/env-vars) | A | 6 |
| [Speed up responses with fast mode](https://code.claude.com/docs/en/fast-mode) | A | 1 |
| [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp) | A | 1 |
| [Manage Claude's memory](https://code.claude.com/docs/en/memory) | A | 1 |
| [Configure models](https://code.claude.com/docs/en/model-config) | A | 6 |
| [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching) | A | 6, [`cc-cache-exclude-dynamic`](../tips/cc-cache-exclude-dynamic.md), [`cc-cache-system-prompt-snapshot`](../tips/cc-cache-system-prompt-snapshot.md), [`cc-context-background-spend`](../tips/cc-context-background-spend.md) |
| [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference) | A | 7 |
| [Extend Claude with skills](https://code.claude.com/docs/en/skills) | A | 2 |
| [Create custom subagents](https://code.claude.com/docs/en/sub-agents) | A | 4 |
| [Subagent prompt-cache cost report](https://github.com/anthropics/claude-code/issues/74318) | B | 1 |
| [Subagent maxTurns report](https://github.com/anthropics/claude-code/issues/79303) | B | 1 |
| [Agent summary request share report](https://github.com/anthropics/claude-code/issues/86879) | B | 1 |
| [Mistral Vibe CHANGELOG](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/CHANGELOG.md) | A | 4 |
| [Mistral Vibe programmatic mode](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/docs/programmatic-mode.md) | A | 8 |
| [Mistral Vibe source: _runtime.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/app_server/_runtime.py) | A | 1 |
| [Mistral Vibe source: built-in agents (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/agents/models.py) | A | 2 |
| [Mistral Vibe source: vibe_schema.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/vibe_schema.py) | A | 5 |
| [Mistral Vibe source: completion_budget.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/llm/completion_budget.py) | A | 2 |
| [Mistral Vibe 3.2.9 import skill](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/import/SKILL.md) | A | 1 |
| [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md) | A | 21 |
| [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md) | A | 6 |
| [Codex source: core config resolution (rust-v0.166.0)](https://github.com/openai/codex/blob/rust-v0.166.0/codex-rs/core/src/config/mod.rs) | A | 1 |
| [Codex source: debug prompt-input (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/cli/src/main.rs) | A | 2 |
| [Codex source: profile loading (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/config/src/loader/mod.rs) | A | 1 |
| [Codex config schema (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/config.schema.json) | A | 11 |
| [Codex source: context_window.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/session/context_window.rs) | A | 1 |
| [Codex source: review.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/tasks/review.rs) | A | 1 |
| [Codex source: auth manager.rs (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/login/src/auth/manager.rs) | A | 1 |
| [Codex shipped model catalog (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/models-manager/models.json) | A | 2 |
| [Codex runaway delegation report](https://github.com/openai/codex/issues/38989) | B | 1 |
| [Codex CLI 0.175.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.175.0) | A | 3 |
| [Codex CLI 0.180.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.180.0) | A | 3 |
| [Codex AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | A | 1 |
| [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) | A | 1 |
| [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli) | A | 2 |
| [Codex advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced) | A | 1 |
| [Codex basic configuration](https://learn.chatgpt.com/docs/config-file/config-basic) | A | 1 |
| [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference) | A | 5 |
| [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode) | A | 2 |
| [Codex pricing](https://learn.chatgpt.com/docs/pricing) | A | 2 |
| [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing) | A | 1 |
| [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | A | 2 |
| [Antigravity docs: Choose a model](https://antigravity.google/docs/models) | A | 3 |
| [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference) | A | 9 |
| [Antigravity pricing](https://antigravity.google/pricing) | A | 2 |
| [Claude plans and pricing](https://claude.com/pricing) | A | guides: Pro $20 monthly, Max $100, Ultra $200 |
| [CNB daily exchange rates](https://www.cnb.cz/cs/financni-trhy/devizovy-trh/kurzy-devizoveho-trhu/kurzy-devizoveho-trhu/denni_kurz.txt?date=27.12.2026) | A | Czech guide: 22.915 CZK/USD, published 2026-12-23 |
| [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) | A | Start here config: 0.70 input, 0.07 cached, 2.10 output |
| [Codex CLI 0.178.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.178.0) | A | [`codex-measure-status`](../tips/codex-measure-status.md) |
| [ChatGPT and Codex usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits) | A | [`codex-measure-status`](../tips/codex-measure-status.md) |
| [Antigravity docs: Effort command](https://antigravity.google/docs/cli/commands/effort) | A | 1 |
| [Antigravity docs: Compact command](https://antigravity.google/docs/commands/compact) | A | 2 |
| [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md) | A | 9 |
| [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations) | A | 2 |
| [Antigravity docs: CLI best practices](https://antigravity.google/docs/cli/best-practices) | A | 3 |
| [Antigravity docs: Rules](https://antigravity.google/docs/rules) | A | 1 |
| [Antigravity docs: Agent skills](https://antigravity.google/docs/skills) | A | 1 |
| [Antigravity docs: MCP](https://antigravity.google/docs/mcp) | A | 1 |
| [Antigravity docs: Hooks](https://antigravity.google/docs/hooks) | A | 2 |
| [Antigravity docs: Custom subagents](https://antigravity.google/docs/subagents) | A | 1 |
| [Antigravity docs: Swarm](https://antigravity.google/docs/swarm) | A | 1 |
| [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless) | A | 3 |
| [Antigravity docs: Plans](https://antigravity.google/docs/plans) | A | 1 |
| [Antigravity docs: At mentions](https://antigravity.google/docs/at-mentions) | A | 1 |
| [Antigravity docs: Choose an execution mode](https://antigravity.google/docs/cli/modes) | A | 1 |
| [Antigravity docs: Grill-me command](https://antigravity.google/docs/commands/grill-me) | A | 1 |
| [Mistral Vibe source: model_catalog.py (3.2.9)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/core/config/layers/model_catalog.py) | A | 2 |
