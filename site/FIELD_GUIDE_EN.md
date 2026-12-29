# Cheaper CLI Sessions: a measured field guide for Claude Code, Codex and Antigravity CLI

> **Holiday limits (valid until 3 January 2027, 4pm PT)**
> - **Claude subscriptions:** from 21 December 2026 usage counts only half toward five-hour and weekly limits. Pro, Max, Ultra, Team and seat-based Enterprise, on web, desktop, mobile and Claude Code. The account or organization must have been created before 21 December 2026, 10am PT. Nothing to switch on.
> - **Not covered:** the API, usage credits, Bedrock, Claude Platform on AWS, Google Cloud, Microsoft Foundry, Free plans and some Enterprise types.
> - **API and turns:** we found no holiday offer for the API. `--max-turns` and `--max-budget-usd` work only with `-p` and set no limit unless you pass them; the budget can be overshot slightly.
> - **Codex, Mistral Vibe, Antigravity:** as of 27 December 2026 we found no official holiday offer.
>
> Source: [Holiday 2026 usage promotion](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion), checked 27 December 2026. This box expires after 3 January.

> New: [Start here](START_HERE_EN.md) with Mistral Vibe, a comparison table, recipes and ready-made rules. The library has 156 cards, extended on 27 December 2026.

First verified 21 August 2026 on Claude Code 2.1.238 and Codex CLI 0.149.0. Extended 29 November 2026 with cards checked on Claude Code 2.1.332, Codex CLI 0.166.0 to 0.172.0 and Antigravity CLI 1.5.18. Extended again 30 November 2026 with 22 deep-corner cards checked on Claude Code 2.1.332, Codex CLI 0.166.0 (source code), Antigravity CLI 1.5.20 and git 2.54.0. The cards were fact-checked again on 27 December 2026 (one, `codex-reading-skeleton`, still carries its 21 August date). Versions, defaults, prices and model names in this guide are as of 27 December 2026 unless another date is given. Each card states its own verification date and versions. Product defaults change quickly; every recommendation below has a stable card ID, an evidence tier, a version note, a trade-off, and a verification step in [`tips/`](tips/).

## The problem in one paragraph

Coding-agent sessions become expensive by accumulation, not one spectacular prompt. Every turn can carry system instructions, repository memory, conversation history, tool definitions, tool output, and cache traffic. Delegated workers repeat some of that context. Compaction consumes tokens and can trigger rereads. A subscription hides the dollar curve until a limit appears; an API account exposes the curve immediately. The useful target is therefore not “fewest tokens” or “shortest answer.” It is **lowest cost or plan capacity per correct, accepted result**, with retries and review included.

## Read this first: three billing realities

### 1. API usage is a metered bill

Ordinary input, cache writes, cache reads, output, and reasoning output do not have the same price. Anthropic's default five-minute cache write costs more than ordinary input, while a cache read is much cheaper; a one-hour write has a larger premium. OpenAI likewise distinguishes cached input and output in current model pricing. Raw token totals cannot be multiplied by one rate.

Record model, version, cache fields, and correctness. A model that costs less per token may loop longer. A compression layer that removes bytes may destroy a reusable prefix. A cheap failed attempt followed by an expensive retry can be the most expensive route.

### 2. A subscription is a capacity problem

Claude Pro/Max and ChatGPT plans include CLI capacity subject to limits. The dollar value shown by Claude Code can be API-equivalent telemetry rather than an incremental charge. Codex `/status` shows remaining plan capacity; it is not an API invoice. Optimize successful work per reset window and week, not a fictional per-turn bill.

Use the vendor's current checkout for plan prices and taxes. Never compare “$0.08” from an API benchmark with “free” subscription work without explaining that they are different economic systems.

### 3. Enterprise is a budget and risk problem

An enterprise may pay contracted rates, cloud-provider markups, shared quotas, or internal chargeback. It also pays for review, incident risk, source-code exposure, and unsupported middleware. Model routing and third-party gateways need security and policy review. The technically cheapest endpoint can be the wrong organizational choice.

## The 10-minute setup

1. **Write down reality.** Record CLI version, model, effort, billing mode, and repository commit. Use [`cc-measure-usage`](tips/cc-measure-usage.md), [`codex-measure-status`](tips/codex-measure-status.md), and [`codex-measure-exec-json`](tips/codex-measure-exec-json.md).
2. **Expose growth.** Run Claude `/context`; add a no-token local status line with [`cc-measure-statusline`](tips/cc-measure-statusline.md). In Codex, inspect `/status`.
3. **Trim the tool surface.** Disconnect MCP servers the task cannot use, but leave Claude Tool Search enabled. The distinction matters: our benchmark found a cheaper empty MCP surface and a much more expensive `ENABLE_TOOL_SEARCH=false` run.
4. **Choose the posture before the first large turn.** Light, well-scoped work starts on Sonnet or an appropriate Codex mid-tier model, complex multi-step work on a stronger one; deterministic lookup gets low effort. Do not flip model and effort repeatedly in a warm session.
5. **Audit always-on instructions.** Keep commands, boundaries, and non-obvious conventions. Move procedures to skills or path-scoped files. “No instructions” is not the goal; high signal per always-on byte is.

If you only do those five things, you will catch the largest avoidable classes without redesigning your workflow.

### How to read the labels

`VERIFIED` means the named command, setting, mechanism, or preserved local result is supported by current primary evidence. It does not mean every reader will save the same percentage. `REPORTED` means an original paper, repository, or issue documents the behavior, but this project did not reproduce its cost outcome. `Benchmarked` means at least three baseline and three variant runs under the protocol; `measured` would mean a weaker single run, and no headline relies on one. `Unquantified` is deliberate: the mechanism is real, but repository size, model choice, cache state, and retries make a universal number dishonest. Open the linked card before copying a setting; its version range and verification step are part of the recommendation.

## Claude Code field cards

### Model routing and reasoning

1. [`cc-routing-explore-haiku`](tips/cc-routing-explore-haiku.md) — Since 2.1.198, built-in Explore inherits the session model. A project agent named Explore can pin routine read-only search to Haiku. Our small Sonnet-parent benchmark lowered median API-equivalent cost 11.3%; the answer remained correct. Haiku can still miss abstraction-heavy code, and a Haiku parent has little to save.
2. [`cc-routing-subagent-env`](tips/cc-routing-subagent-env.md) — `CLAUDE_CODE_SUBAGENT_MODEL=haiku` is only a process-wide default: a per-call model or a `model` field in the agent definition wins, and built-in Explore and Plan ignore it. Adding `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (2.1.257+) overrides all of these, so unset it before complex delegated reasoning.
3. [`cc-routing-subagent-effort`](tips/cc-routing-subagent-effort.md) — Current agent frontmatter supports `effort: low`. Pair it with a read-only locator rather than lowering every worker indiscriminately.
4. [`cc-routing-sonnet-default`](tips/cc-routing-sonnet-default.md) — Use Sonnet for light, well-scoped tasks. The official cost guide suggests Opus for most coding and complex multi-step work, and an automatic cheap-first rule can cost more after retries.
5. [`cc-reasoning-low-simple`](tips/cc-reasoning-low-simple.md) — Thinking tokens are output. Launch deterministic tasks with `--effort low`, but choose the setting before a cache-sensitive phase: on most models changing effort invalidates the next cache hit, while with an API key or subscription it does not on Fable 5.1 and later, Opus 5.5 and later, Sonnet 5.5 and later, and Haiku 5.5.

### Context and cache economics

6. [`cc-context-clear-unrelated`](tips/cc-context-clear-unrelated.md) — Save a short handoff, then `/clear` before an unrelated objective. A generated compact summary still carries the previous task.
7. [`cc-context-compact-breakpoint`](tips/cc-context-compact-breakpoint.md) — Compact after a coherent phase and tell the summarizer exactly which files, failures, decisions, and next actions must survive. Compaction itself costs tokens.
8. [`cc-context-rewind-branch`](tips/cc-context-rewind-branch.md) — Rewind a failed detour instead of summarizing it into the future. Copy any valuable finding first.
9. [`cc-context-btw-side-question`](tips/cc-context-btw-side-question.md) — Use `/btw` for disposable questions that should not enter main history. Keep implementation decisions in the durable thread.
10. [`cc-context-audit`](tips/cc-context-audit.md) — `/context` tells you whether history, instructions, files, or tools dominate. Optimize the measured category.
11. [`cc-context-autocompact`](tips/cc-context-autocompact.md) — Make `/autocompact` an intentional policy for long runs and keep a handoff before autonomous work.
12. [`cc-context-doctor`](tips/cc-context-doctor.md) — `/doctor` can surface unused context contributors and bloated instruction material. Review its suggestions; do not apply them blindly.
13. [`cc-cache-stable-prefix`](tips/cc-cache-stable-prefix.md) — Model, fast mode, tool definitions, and system instructions shape the cache key; effort does too on most models, but not on the newest ones (see the tip). Stable productive phases are valuable.
14. [`cc-cache-serial-warmup`](tips/cc-cache-serial-warmup.md) — Concurrent cold API requests cannot reuse a write that has not begun returning. Warm shared context once, then launch a bounded independent batch.
15. [`cc-cache-new-session-after-upgrade`](tips/cc-cache-new-session-after-upgrade.md) — A resumed session keeps its system prompt by default; the first new conversation after an upgrade builds its cache from the top.
16. [`cc-cache-respect-ttl`](tips/cc-cache-respect-ttl.md) — As of 27 December 2026, Claude Code uses a one-hour cache for a subscription main session, five minutes for API-style sessions, and five minutes for subagents. Batch related API work, but never rush human review merely to preserve a hit.

### Instructions, tools, and reading

17. [`cc-instructions-lean-claude-md`](tips/cc-instructions-lean-claude-md.md) — Official guidance targets fewer than 200 lines. Keep facts that prevent rediscovery; delete duplicated prose. Controlled research suggests good repository instructions can reduce runtime, so “delete CLAUDE.md” is not this tip.
18. [`cc-instructions-skills`](tips/cc-instructions-skills.md) — Move a long procedure into an on-demand skill. The body loads when used and then remains in that session, so concise skills still matter.
19. [`cc-instructions-path-rules`](tips/cc-instructions-path-rules.md) — Scope frontend, database, and release rules to relevant paths rather than charging every task for every domain.
20. [`cc-tools-tool-search`](tips/cc-tools-tool-search.md) — Keep Tool Search enabled. In three trivial Haiku runs, disabling it raised median context traffic from about 20k to 46k tokens because definitions loaded up front.
21. [`cc-tools-trim-mcp`](tips/cc-tools-trim-mcp.md) — Remove irrelevant servers. In the same one-turn fixture, a strict empty MCP configuration moved median context traffic only from 20,248 to 19,277 tokens; the larger dollar gap came from cache state and is not a saving.
22. [`cc-tools-code-intelligence`](tips/cc-tools-code-intelligence.md) — A language-aware definition/reference jump can replace repeated grep-read-guess loops. It is weak on generated and highly dynamic code.
23. [`cc-tools-filter-output`](tips/cc-tools-filter-output.md) — Preserve exit status, errors, warnings, and a small tail; store the full log outside the prompt. Blind truncation can remove the cause.
24. [`cc-reading-targeted`](tips/cc-reading-targeted.md) — Search first and open the justified file set. Our targeted variant cut median cost 37.1% and median turns in half, with every answer correct. Reported context traffic rose through cache reads, so this is not marketed as a raw-token saving.
25. [`cc-reading-targeted`](tips/cc-reading-targeted.md) — Merged into this card.

### Output, automation, and delegation

26. [`cc-output-concise`](tips/cc-output-concise.md) — A precise answer contract improves usability, but benchmark the whole loop. Our under-40-word variant had lower median cost yet more median output tokens and turns. The mechanism did not hold cleanly.
27. [`cc-workflow-headless-json`](tips/cc-workflow-headless-json.md) — Use `claude -p --output-format json` for fixed jobs and preserve raw records. Structured output eliminates terminal scraping and prompt drift.
28. [`cc-workflow-plan-complex`](tips/cc-workflow-plan-complex.md) — Plan migrations, risky architecture, and ambiguous multi-file work. Directly execute obvious bounded changes. Measure total accepted attempts, not ceremony.
29. [`cc-delegation-isolate-verbose`](tips/cc-delegation-isolate-verbose.md) — Put broad research in a separate worker and return a short evidence packet with paths and uncertainty. The worker still pays for its own window.
30. [`cc-delegation-cap-fanout`](tips/cc-delegation-cap-fanout.md) — Small, non-overlapping fan-out buys latency. Official guidance estimates agent teams can use roughly seven times a standard session in plan mode; aggregate every worker.
31. [`cc-measure-usage`](tips/cc-measure-usage.md) — Repeat a fixed task at least three times and separate API cost from subscription capacity.
32. [`cc-measure-statusline`](tips/cc-measure-statusline.md) — Make context, cache, cost estimate, and limits visible without an extra model message.

### Added 29 November 2026 (Claude Code 2.1.332)

33. [`cc-cache-exclude-dynamic`](tips/cc-cache-exclude-dynamic.md) — --exclude-dynamic-system-prompt-sections moves cwd, env, memory paths, and git status into the first user message.
34. [`cc-cache-system-prompt-snapshot`](tips/cc-cache-system-prompt-snapshot.md) — Recording the system prompt once per conversation prevents mid-session prompt drift from busting cache on resume.
35. [`cc-cache-subagent-ttl`](tips/cc-cache-subagent-ttl.md) — Subagents default to a 5-minute cache TTL even on subscriptions; 1h TTL avoids repeated cold writes on slow multi-step workers.
36. [`cc-cache-no-midsession-switch`](tips/cc-cache-no-midsession-switch.md) — Each model and each speed has its own cache, so a mid-session switch re-reads the whole conversation uncached.
37. [`cc-cache-main-ttl-1h`](tips/cc-cache-main-ttl-1h.md) — On API keys, cloud providers, and usage credits the main conversation cache lasts five minutes; promptCacheTtl 1h keeps it across breaks.
38. [`cc-context-background-worktree`](tips/cc-context-background-worktree.md) — Run long or parallel work in isolated background sessions and git worktrees instead of crowding one main window.
39. [`cc-context-background-spend`](tips/cc-context-background-spend.md) — Idle compaction, goal check-ins, prompt suggestions, cross-session messages, and loops can spend tokens between your prompts.
40. [`cc-context-cap-1m`](tips/cc-context-cap-1m.md) — As of 27 December 2026, the default auto-compact window on 1M models is 400K, so compaction runs near 367K; roughly 967K applies only if you opt in with `/autocompact 1M`.
41. [`cc-routing-opusplan`](tips/cc-routing-opusplan.md) — The opusplan alias uses Opus in plan mode and Sonnet for execution, so the expensive model only does the reasoning-heavy part.
42. [`cc-reasoning-inline-ultrathink`](tips/cc-reasoning-inline-ultrathink.md) — Keep a lower baseline effort and invoke deep thinking only on the single hard turn where architecture or bugs demand it.
43. [`cc-tools-builtin-subset`](tips/cc-tools-builtin-subset.md) — --tools and --disallowedTools remove unused built-in tool schemas and stop unwanted side paths in -p runs.
44. [`cc-tools-hook-filter-tests`](tips/cc-tools-hook-filter-tests.md) — A hook can rewrite test commands so only the tail of the output enters context, without relying on the model to remember.
45. [`cc-tools-cli-over-mcp`](tips/cc-tools-cli-over-mcp.md) — gh, aws, gcloud, or sentry-cli add no tool listing to context; an MCP server for the same service does.
46. [`cc-workflow-bare-scripts`](tips/cc-workflow-bare-scripts.md) — Minimal mode skips hooks, LSP, plugin sync, auto-memory, keychain reads, and CLAUDE.md auto-discovery.
47. [`cc-workflow-max-budget`](tips/cc-workflow-max-budget.md) — --max-budget-usd sets a dollar ceiling for API calls in -p runs while --no-session-persistence skips saving the session.

## Measured, not estimated

The complete protocol and raw ranges are in [`research/measurements.md`](research/measurements.md). Five experiment families covered six published recommendations. This is a dated record: the runs are from 20 August 2026 on Claude Code 2.1.237 and Codex CLI 0.149.0, and models and prices have changed since.

| Experiment | Baseline | Variant | Honest result |
|---|---:|---:|---|
| MCP surface | 20,248 tokens | 19,277 tokens empty MCP | Small difference in context traffic; the dollar medians mixed cold and warm cache. |
| Tool Search | 20,248 tokens default | 45,875 tokens disabled | Failed: disabling it more than doubled context traffic. |
| Concise contract | $0.0268 | $0.0176 | Mixed: lower dollar median, but more median output and turns. |
| Targeted read | $0.0286 | $0.0180 | 37.1% lower cost, half the turns, all correct; more reported cache traffic. |
| Haiku finder | $0.0906 inherited Sonnet | $0.0803 pinned Haiku | 11.3% lower, all correct on an easy fixture. |
| Codex effort | 528 output / 139 reasoning at max | 374 / 0 at low | Usage signal only: one separate low sample was correct, but the nine-run loop did not preserve answer texts. |

Every comparison has three runs per variant. Five Claude tips have preserved answer-level quality checks; the Codex effort row does not and must be rerun before it becomes a validated saving. The sample is too small for a universal forecast. Its value is falsification: it caught attractive stories that raw final-answer length would have hidden.

### Tips that didn't hold up

- `ENABLE_TOOL_SEARCH=false` did not make startup cheaper; in M1 it more than doubled median context traffic.
- A visible answer under 40 words did not reliably shrink the agent loop; M2 used more median output and turns.
- Targeted reading did not mean fewer reported raw tokens; M3 was cheaper because the traffic mix and loop changed.
- No primary source or benchmark supported one universal Codex auto-compaction threshold.
- Current Codex no longer accepts the seed's inline `[profiles.name]` model as the documented profile format.
- The nine-run Codex effort telemetry was not a complete publishable benchmark because its pipeline discarded answer events.

The failed claims remain in [`research/measurements.md`](research/measurements.md) with raw conditions so a future version can retest them instead of quietly rediscovering them.

## Anti-patterns

1. **Disable Tool Search to reduce context.** It failed M1 and forced eager definitions.
2. **Load every source file “for context.”** It doubled median turns versus targeted search in M3.
3. **Judge cost by the visible final paragraph.** M2's short answers hid a longer median loop.
4. **Switch model or effort every turn.** The next request loses the warm prefix.
5. **Run a huge cold fan-out.** Workers duplicate cache writes and repository scans.
6. **Compact an abandoned investigation.** Rewind it; otherwise the summary preserves noise.
7. **Resume a very long old session after upgrading.** A changed system prefix can make it cold.
8. **Delete all repository instructions.** The agent may spend more rediscovering commands and constraints.
9. **Paste generated documentation into always-on memory.** It taxes every task and dilutes the important rules.
10. **Treat cache-read tokens like ordinary input.** Their price and purpose differ.
11. **Publish a universal Codex compaction threshold.** No primary evidence supported one; the seed's key name was also wrong.
12. **Use legacy `[profiles.fast]` Codex syntax.** Current profiles are separate files.
13. **Babysit repeated compact-and-reread loops.** Stop, write a handoff, and restart after no new accepted progress.
14. **Install a third-party router as a harmless cost tweak.** It is a code, credential, policy, and data-residency decision.
15. **Rotate accounts or evade limits.** This guide optimizes supported use; it does not bypass terms or controls.

## Codex CLI: a parallel playbook

Codex is not configured through Claude files. User defaults live in `~/.codex/config.toml`; trusted project defaults live in `.codex/config.toml`. Since 0.134.0, named profiles are separate files such as `~/.codex/fast.config.toml`, selected with `codex --profile fast`. The old `[profiles.fast]` table is not current syntax.

### Configuration and routing

48. [`codex-config-path`](tips/codex-config-path.md) — Put Codex keys in Codex TOML and do not rely on `-c key=value`, which is deprecated since 0.175.
49. [`codex-reasoning-effort`](tips/codex-reasoning-effort.md) — Our nine-run telemetry put low median output 29.2% below max. The loop failed to preserve those answers; only a separate low sample is quality-auditable. Re-run with a correctness rubric before adopting the saving.
50. [`codex-plan-effort`](tips/codex-plan-effort.md) — `plan_mode_reasoning_effort` is a real separate key. A stronger plan does not require every execution turn to use the same effort.
51. [`codex-profiles-v2`](tips/codex-profiles-v2.md) — Build `fast`, `default`, and `deep` profile files. Treat old inline profile examples as outdated.
52. [`codex-model-routing`](tips/codex-model-routing.md) — As of 27 December 2026, the GPT-6 family has Luna as the small tier and Sol, Terra and Astra as larger ones, with different plan-credit and API economics. Route deterministic work to the smallest validated tier; names and prices need monthly review.
53. [`codex-subagent-defaults`](tips/codex-subagent-defaults.md) — `[agents]` can set a smaller default subagent model and lower reasoning effort independently of the parent.
54. [`codex-subagent-cap`](tips/codex-subagent-cap.md) — Set `max_concurrent_threads_per_session` so a broad delegation prompt cannot spawn an unbounded bill or quota drain. 3 is already the V2 default; go lower to restrict it further.

### Context, tools, and instructions

55. [`codex-compaction-key`](tips/codex-compaction-key.md) — The current key is `model_auto_compact_token_limit`, with a documented scope. Keep the default until telemetry justifies a number; the card leaves the schematic setting commented.
56. [`codex-reading-skeleton`](tips/codex-reading-skeleton.md) — Map symbols and callers before full bodies, then test against broad-read correctness. Evidence remains `REPORTED`.
57. [`codex-tools-trim-mcp`](tips/codex-tools-trim-mcp.md) — Keep the MCP set specific to the profile and workflow; current official pricing guidance explicitly recommends fewer servers for longer limits.
58. [`codex-instructions-lean-agents`](tips/codex-instructions-lean-agents.md) — Keep exact commands and constraints, remove duplication, and scope rules down the tree.
59. [`codex-instructions-byte-cap`](tips/codex-instructions-byte-cap.md) — Codex layers AGENTS.md files root-to-directory under a default combined 32 KiB budget. Nearer files override earlier guidance.
60. [`codex-context-stop-runaway`](tips/codex-context-stop-runaway.md) — An issue read in August 2026 reports a 5.9-hour, 74-compaction failure. It is not a rate, but it justifies a stop condition for repeated compact-and-reread loops.

### Measurement

61. [`codex-measure-status`](tips/codex-measure-status.md) — `/status` tracks plan capacity; do not convert it into an invented invoice.
62. [`codex-measure-exec-json`](tips/codex-measure-exec-json.md) — `codex exec --json` produces input, cached input, output, and reasoning telemetry per completed turn.

### Added 29 November 2026 (Codex CLI 0.166.0 to 0.172.0)

63. [`codex-cache-fast-service-tier`](tips/codex-cache-fast-service-tier.md) — Fast mode spends more credits or plan usage in exchange for speed; Standard is the default and the cheaper choice when wall time is not critical.
64. [`codex-workflow-oss-local`](tips/codex-workflow-oss-local.md) — Route offline formatting, boilerplate, or sensitive local refactoring to Ollama or LM Studio at zero API or plan-credit cost.
65. [`codex-tools-lazy-mcp`](tips/codex-tools-lazy-mcp.md) — Since Codex 0.172.0, optional stdio MCP servers with a cached tool list start on first use instead of every session launch.
66. [`codex-tools-output-token-limit`](tips/codex-tools-output-token-limit.md) — Merged into this card.
67. [`codex-workflow-ephemeral-clean`](tips/codex-workflow-ephemeral-clean.md) — Run one-off codex exec automation without saving rollout history or loading your personal config.toml.
68. [`codex-workflow-worktree-exec-resume`](tips/codex-workflow-worktree-exec-resume.md) — Keep interactive threads clean by running parallel work in --worktree, scripted diff reviews via codex review, and resuming headless steps with preserved sandbox.

## Antigravity CLI

Antigravity CLI (`agy`) is Google's terminal coding agent. It has its own models, rules, MCP configuration, subagents and usage reporting, so Claude and Codex settings do not carry over. The cards below were checked against `agy` 1.5.18 and the official Antigravity documentation on 29 November 2026, and rechecked on 27 December 2026.

69. [`agy-context-inspect-and-compact`](tips/agy-context-inspect-and-compact.md) — /context shows the auto-compaction threshold; check it and run /compact at phase boundaries.
70. [`agy-context-rewind-and-fork`](tips/agy-context-rewind-and-fork.md) — Stop runaway loops early with Esc and roll back failed branches with /rewind, which also reverts file changes; /fork copies only the conversation, not your files.
71. [`agy-delegation-subagents-and-workflows`](tips/agy-delegation-subagents-and-workflows.md) — Pin read-only subagents to the flash tier with compact outputs, and start /swarm only for truly parallel work.
72. [`agy-instructions-rules-budget`](tips/agy-instructions-rules-budget.md) — Always-on rules share a 20,000-token rules budget (24,000 bytes per file); move runbooks into progressive-disclosure .agents/skills/.
73. [`agy-workflow-headless-and-usage`](tips/agy-workflow-headless-and-usage.md) — Monitor 5-hour and weekly quotas (weekly only on Free and Plus) or AI credits via /usage and /credits, and bound agy -p jobs with --print-timeout and --json-schema.
74. [`agy-routing-models-by-tier`](tips/agy-routing-models-by-tier.md) — Run agy models to list the models your account can use and use /model <model> <prompt> for one-off queries without switching your session default.
75. [`agy-reading-at-mentions-and-plan`](tips/agy-reading-at-mentions-and-plan.md) — Point agy directly to target files with @path and resolve ambiguity in --mode plan or /grill-me before spending turns on edits.
76. [`agy-reasoning-effort-budget`](tips/agy-reasoning-effort-budget.md) — Use --effort at launch for one-off work so mechanical edits do not burn deep thinking budgets; /effort in a session saves the level as your default.
77. [`agy-tools-trim-mcp-and-hooks`](tips/agy-tools-trim-mcp-and-hooks.md) — Disable unused servers with agy mcp disable (a global setting) and run deterministic lint/output filters via .agents/hooks.json instead of agent turns.

## Grok Build, DeepSeek and new Antigravity tips (28 December 2026)

None of these cards was reproduced with a model run, so all are `REPORTED`. Cards marked "From users" come from issues, forums, Hacker News and blogs; treat them as leads and check them on your own work. DeepSeek here means its API inside existing coding CLIs: we found no official terminal coding CLI from DeepSeek.

### Grok Build

- [`grok-users-api-key-billing`](tips/grok-users-api-key-billing.md): From users: an exported key can move work from the subscription pool to API rates.
- [`grok-users-secrets-isolation`](tips/grok-users-secrets-isolation.md): From users: version 0.2.93 was reported to upload whole Git repositories including history.
- [`grok-users-weekly-pool`](tips/grok-users-weekly-pool.md): From users: reports about the weekly allowance differ widely.
- [`grok-users-price-band-compaction`](tips/grok-users-price-band-compaction.md): From users: one project capped its Grok context near 190K after sessions grew past 400K.
- [`grok-users-commit-before-rewind`](tips/grok-users-commit-before-rewind.md): From users: a guide warns that /rewind drops uncommitted edits.
- [`grok-users-hooks-fail-closed`](tips/grok-users-hooks-fail-closed.md): From users: a crashed or timed-out hook lets the call through by default.
- [`grok-users-third-party-oauth`](tips/grok-users-third-party-oauth.md): From users: api.x.ai and the CLI proxy can draw from different limits.
- [`grok-measure-usage-context`](tips/grok-measure-usage-context.md): /usage shows credit use and /context shows how full the window is.
- [`grok-reasoning-effort`](tips/grok-reasoning-effort.md): Use --effort or /effort for the task at hand and keep a moderate default in config.toml.
- [`grok-context-compact-threshold`](tips/grok-context-compact-threshold.md): Use /compact at phase boundaries and lower auto_compact_threshold_percent if sessions grow.
- [`grok-instructions-inspect-rules`](tips/grok-instructions-inspect-rules.md): Grok loads AGENTS.md, CLAUDE.md and rule folders in full, with no size cap.
- [`grok-tools-compat-mcp`](tips/grok-tools-compat-mcp.md): Grok also loads MCP servers from Claude, Cursor and .mcp.json configs.
- [`grok-reading-respect-gitignore`](tips/grok-reading-respect-gitignore.md): respect_gitignore is off by default, so search and read tools can see build output.
- [`grok-tools-bash-output-limit`](tips/grok-tools-bash-output-limit.md): A smaller cap keeps long logs from filling the window.
- [`grok-delegation-limit-subagents`](tips/grok-delegation-limit-subagents.md): Subagents are on by default and each runs its own context.
- [`grok-workflow-headless-bounds`](tips/grok-workflow-headless-bounds.md): Limit turns, switch off web search when not needed and read JSON output.
- [`grok-workflow-disable-goal-workflows`](tips/grok-workflow-disable-goal-workflows.md): /goal and workflows run many rounds or fan out to subagents.

### DeepSeek

- [`deepseek-users-attribution-header`](tips/deepseek-users-attribution-header.md): From users: a changing fingerprint at the start of the system prompt can break prefix caching.
- [`deepseek-users-plugin-prefix`](tips/deepseek-users-plugin-prefix.md): From users: one plugin that wrote the session size into the system prompt dropped cache reads to 14.6%.
- [`deepseek-users-routed-cache`](tips/deepseek-users-routed-cache.md): From users: a few lost prefixes can be a quarter of the bill while the average looks fine.
- [`deepseek-users-plan-then-flash`](tips/deepseek-users-plan-then-flash.md): From users: Flash does well with a complete plan and invents what the plan leaves out.
- [`deepseek-users-effort-when-looping`](tips/deepseek-users-effort-when-looping.md): From users: low effort is not always cheaper if it fails repeatedly.
- [`deepseek-users-reasoning-content-400`](tips/deepseek-users-reasoning-content-400.md): From users: older routers and clients drop the reasoning text that tool-call turns must send back.
- [`deepseek-users-harness-lockdown`](tips/deepseek-users-harness-lockdown.md): From users: a review of a release candidate found the sandbox limits writes, not reads or network.
- [`deepseek-setup-claude-code`](tips/deepseek-setup-claude-code.md): DeepSeek documents environment variables that point Claude Code at its Anthropic-compatible endpoint.
- [`deepseek-routing-model-mapping`](tips/deepseek-routing-model-mapping.md): Requests for claude-opus models run on deepseek-v4-pro and are billed at the Pro price.
- [`deepseek-reasoning-effort`](tips/deepseek-reasoning-effort.md): The DeepSeek example sets CLAUDE_CODE_EFFORT_LEVEL=max; the API default is high.
- [`deepseek-budget-off-peak`](tips/deepseek-budget-off-peak.md): Off-peak rates are half of the peak rates.
- [`deepseek-cache-stable-prefix`](tips/deepseek-cache-stable-prefix.md): Caching is automatic and matches only an identical prefix.
- [`deepseek-context-compact-window`](tips/deepseek-context-compact-window.md): The example lets the context grow to 786432 tokens before compaction.
- [`deepseek-setup-codex-review-script`](tips/deepseek-setup-codex-review-script.md): DeepSeek offers a script that rewrites Codex configuration; download it and read it first.
- [`deepseek-tools-web-search-tokens`](tips/deepseek-tools-web-search-tokens.md): Server-side search calls are not billed, but their results and summaries are.
- [`deepseek-setup-opencode`](tips/deepseek-setup-opencode.md): OpenCode has a built-in DeepSeek provider, so no environment variables are needed.

### Antigravity CLI

- [`agy-users-cache-pause`](tips/agy-users-cache-pause.md): From users: one telemetry report shows cache hits falling to zero after 15 minutes of pause.
- [`agy-users-high-tier-long-turns`](tips/agy-users-high-tier-long-turns.md): From users: a forum report shows the top model losing cache during long turns.
- [`agy-users-compact-override-200k`](tips/agy-users-compact-override-200k.md): From users: users who hit early compaction set the threshold as an absolute number.
- [`agy-users-update-precheck-drain`](tips/agy-users-update-precheck-drain.md): From users: a background safety check once drained plan quota; newer builds moved it off.
- [`agy-users-ab-usage`](tips/agy-users-ab-usage.md): From users: read the quota before and after the same task instead of trusting general advice.
- [`agy-budget-ai-credits-off`](tips/agy-budget-ai-credits-off.md): useG1Credits decides whether requests keep running on paid AI credits after the plan quota is used up.
- [`agy-measure-usage-indicators`](tips/agy-measure-usage-indicators.md): The opt-in usageIndicators setting keeps context use, remaining quota and reset time in view.
- [`agy-delegation-scope-goal-swarm`](tips/agy-delegation-scope-goal-swarm.md): Autonomous and multi-agent commands have wide reach; /goal has no iteration cap.
- [`agy-context-btw-side-question`](tips/agy-context-btw-side-question.md): /btw answers a side question in the background without interrupting the main conversation.

## Copilot CLI, Gemini CLI and OpenCode (28 December 2026)

Copilot CLI 1.0.129 and OpenCode 2.7.0 were checked locally (help, settings, config loading) without a model run. Gemini cards were checked against the 0.59.0 documentation and `--help` (stable is 0.74.1) and apply to Code Assist licences and paid API keys only. Cursor CLI is now part of Grok Build.

### GitHub Copilot CLI

- [`copilot-measure-usage-context`](tips/copilot-measure-usage-context.md): /usage shows per-model tokens for the session and /context shows what fills the window.
- [`copilot-budget-session-limit`](tips/copilot-budget-session-limit.md): --max-ai-credits sets a soft limit; a non-interactive run ends when it is reached.
- [`copilot-routing-model-effort-early`](tips/copilot-routing-model-effort-early.md): Changing model, effort, context size or tools mid-session loses the prompt cache.
- [`copilot-context-clear-compact`](tips/copilot-context-clear-compact.md): A long thread sends its whole history with every request; /ask keeps side questions out of it.
- [`copilot-rules-instruction-files`](tips/copilot-rules-instruction-files.md): It merges Copilot, AGENTS.md, CLAUDE.md and GEMINI.md files, so duplicates are all sent.
- [`copilot-tools-trim-mcp`](tips/copilot-tools-trim-mcp.md): Tool definitions add to the context of every request, including the built-in GitHub MCP server.
- [`copilot-delegation-subagent-models`](tips/copilot-delegation-subagent-models.md): Subagents run in their own sessions and /fleet can consume more AI credits.
- [`copilot-workflow-headless-permissions`](tips/copilot-workflow-headless-permissions.md): Allow only the tools the task needs; deny rules win even with --allow-all.
- [`copilot-configuration-data-sync`](tips/copilot-configuration-data-sync.md): Local sessions sync to your GitHub account by default; syncing, telemetry and training have separate switches.

### Gemini CLI

- [`gemini-measure-stats`](tips/gemini-measure-stats.md): /stats model shows token counts and quota per model; cached tokens appear only with an API key or Vertex AI.
- [`gemini-context-compression`](tips/gemini-context-compression.md): /compress replaces history with a summary; model.compressionThreshold moves the automatic point.
- [`gemini-rules-memory-and-tree`](tips/gemini-rules-memory-and-tree.md): /memory show prints everything concatenated; context.includeDirectoryTree can be turned off.
- [`gemini-reading-geminiignore`](tips/gemini-reading-geminiignore.md): Paths in .geminiignore are skipped by tools that support it, including @ references.
- [`gemini-tools-limit-mcp-output`](tips/gemini-tools-limit-mcp-output.md): includeTools is an allowlist per MCP server; tools.truncateToolOutputThreshold caps long results.
- [`gemini-delegation-subagent-turns`](tips/gemini-delegation-subagent-turns.md): A subagent keeps its search out of the main history, but its loop defaults to 30 turns.
- [`gemini-budget-headless-turns`](tips/gemini-budget-headless-turns.md): model.maxSessionTurns stops a looping run; JSON output carries token stats.
- [`gemini-configuration-privacy`](tips/gemini-configuration-privacy.md): privacy.usageStatisticsEnabled is on by default; security.disableYoloMode blocks auto-approval of everything.

### OpenCode

- [`opencode-measure-stats`](tips/opencode-measure-stats.md): opencode stats shows recorded usage by days, models and project.
- [`opencode-routing-subagent-models`](tips/opencode-routing-subagent-models.md): A subagent without its own model inherits the model of the parent session.
- [`opencode-reasoning-variants`](tips/opencode-reasoning-variants.md): provider/model#variant selects options such as reasoning effort.
- [`opencode-context-compaction`](tips/opencode-context-compaction.md): compaction.buffer is the share of the window kept free; a larger value compacts sooner.
- [`opencode-rules-agents-md`](tips/opencode-rules-agents-md.md): Where there is no AGENTS.md, OpenCode reads CLAUDE.md, including your global one.
- [`opencode-tools-mcp-deny`](tips/opencode-tools-mcp-deny.md): A disabled server is not connected and a server with all tools denied loses its instructions too.
- [`opencode-workflow-headless-steps`](tips/opencode-workflow-headless-steps.md): steps caps the model steps of an agent; opencode run selects it with --agent.
- [`opencode-cache-warming-cost`](tips/opencode-cache-warming-cost.md): Warming sends real requests before the cache expires; a longer TTL costs more on writes.
- [`opencode-configuration-data`](tips/opencode-configuration-data.md): Some free Console models are exceptions to zero data retention.

### Cursor CLI

- [`grok-reading-cursorignore-not-read`](tips/grok-reading-cursorignore-not-read.md): Cursor CLI is now part of Grok Build, and its terminal UI reads neither .cursorignore nor .cursorindexingignore.

## Cross-tool practices

78. [`cross-measure-correct-solve`](tips/cross-measure-correct-solve.md) — Freeze a fixture and acceptance rubric; publish median, range, cache fields, and accepted runs.
79. [`cross-ccusage`](tips/cross-ccusage.md) — ccusage can aggregate local Claude and Codex logs. It is third-party software and its dollar figures are estimates, not invoices.
80. [`cross-router-caution`](tips/cross-router-caution.md) — A provider router is a security and policy project. No universal copy-paste recommendation is responsible.
81. [`cross-handoff-file`](tips/cross-handoff-file.md) — Before changing session or CLI, write objective, decisions, changed files, tests, risks, and next actions rather than replaying the whole chat.
82. [`cross-no-naive-truncation`](tips/cross-no-naive-truncation.md) — A 2,848-run study found a tested raw-output reduction increased paired reconstructed cost and hurt correctness. Preserve evidence and cache structure.
83. [`cross-parallel-small-batches`](tips/cross-parallel-small-batches.md) — Parallelize independent scopes in the smallest useful bounded batch, with stop conditions and aggregate accounting.

## Deep corners, 30 November 2026

These 22 cards come from places most guides skip: the Claude Code settings, environment-variable and tools references, the Codex source code at tag `rust-v0.166.0`, the Antigravity CLI changelog and hook reference, and git itself. Every card names its primary source and a local check; cards marked `REPORTED` miss one layer and say which.

### Copy-paste starter

Safe defaults from this section. Each line links to its card; read the trade-off before you keep it.

```text
# Claude Code: ~/.claude/settings.json
{ "bashOutputMaxChars": 8000,
  "env": { "CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION": "20",
           "CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS": "3" } }

# Codex: ~/.codex/config.toml
tool_output_token_limit = 4000

# Codex: ~/.codex/local.config.toml, codex --profile local
web_search = "disabled"

# Antigravity CLI: /model -> Orchestrator, same model and Effort for Planner and Executor

# Every CLI: start reviews and history questions with git
git diff --stat main...HEAD
git log -S'<text>' --oneline
```

### Claude Code 2.1.332

84. [`cc-tools-bash-inline-cap`](tips/cc-tools-bash-inline-cap.md) — bashOutputMaxChars below the 30,000-character default sends long successful output to a file with a short preview, so Claude reads it only when needed.
85. [`cc-tools-failing-output-to-file`](tips/cc-tools-failing-output-to-file.md) — A failing command gets only a head-and-tail excerpt of about 10,000 characters and no file path, so the middle of the log is gone.
86. [`cc-workflow-max-turns`](tips/cc-workflow-max-turns.md) — claude -p --max-turns N or CLAUDE_CODE_MAX_TURNS stops a scripted run that would otherwise loop on a task it cannot finish.
87. [`cc-tools-web-search-cap`](tips/cc-tools-web-search-cap.md) — CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION lowers the default cap of 200 searches, shared by the main conversation and its subagents. Since 2.1.290 an interactive session refills it at about 100 calls per hour; with `-p` it applies per turn.
88. [`cc-reading-file-read-cap`](tips/cc-reading-file-read-cap.md) — CLAUDE_CODE_FILE_READ_MAX_OUTPUT_TOKENS below the default limit (at least 25,000 tokens) makes Claude page through large files instead of pulling them in whole. `REPORTED`
89. [`cc-delegation-cap-fanout`](tips/cc-delegation-cap-fanout.md) — Merged into this card.

### Codex CLI 0.166.0 (read from the source code)

90. [`codex-tools-output-token-limit`](tips/codex-tools-output-token-limit.md) — A top-level config key overrides the per-model truncation policy for tool outputs; the shipped catalog uses 10,000 tokens.
91. [`codex-reasoning-goal-token-budget`](tips/codex-reasoning-goal-token-budget.md) — [goals] max_goal_token_budget sets the maximum and the default token budget for new goals, and subagent tokens count toward it.
92. [`codex-tools-web-search-disabled`](tips/codex-tools-web-search-disabled.md) — web_search = "disabled" in config.toml wins over the feature flags; profiles let you keep it on only where needed.
93. [`codex-reasoning-rollout-budget`](tips/codex-reasoning-rollout-budget.md) — features.rollout_budget can cap weighted token use per run with reminders, but in 0.166.0 it is under development and off. `REPORTED`
94. [`codex-measure-debug-models`](tips/codex-measure-debug-models.md) — codex debug models --bundled prints the catalog shipped with your build as JSON, without a network refresh: context window, truncation policy, verbosity, reasoning summary.

### Antigravity CLI 1.5.20

95. [`agy-routing-orchestrator-same-pair`](tips/agy-routing-orchestrator-same-pair.md) — In /model, the same model and Effort for Planner and Executor skips the plan-and-execute phase; the default Effort is high.
96. [`agy-tools-preinvocation-turn-cap`](tips/agy-tools-preinvocation-turn-cap.md) — A PreInvocation hook runs before every model call and can return terminationBehavior terminate, so a cap or policy block costs no model tokens.
97. [`agy-workflow-conversation-fail-fast`](tips/agy-workflow-conversation-fail-fast.md) — Since 1.5.20 an unknown --conversation ID exits non-zero; before, a script silently paid for a fresh conversation.
98. [`agy-configuration-settings-per-job`](tips/agy-configuration-settings-per-job.md) — agy --settings takes a JSON object or file of settings.json keys for this session only and never saves it.
99. [`agy-cache-compact-keeps-prefix`](tips/agy-cache-compact-keeps-prefix.md) — Compaction keeps tool declarations on summarization requests, so the model API can reuse the cached prompt prefix. `REPORTED`
100. [`agy-measure-headless-finished-reason`](tips/agy-measure-headless-finished-reason.md) — With --output-format json, finished_reason is print_timeout when --print-timeout cut the answer short.

### Git, for every CLI

101. [`cross-git-pickaxe-history`](tips/cross-git-pickaxe-history.md) — git log -S and -G return the exact commits that added or removed a string, instead of an agent reading history file by file.
102. [`cross-git-diff-stat-first`](tips/cross-git-diff-stat-first.md) — A stat summary is a few lines; the agent then opens the diff of the relevant files instead of the whole change.
103. [`cross-git-hooks-deterministic-gate`](tips/cross-git-hooks-deterministic-gate.md) — A pre-commit or pre-push hook runs lint, types, and tests with short output, for every CLI and for humans, before the agent spends turns.
104. [`cross-git-range-diff-rereview`](tips/cross-git-range-diff-rereview.md) — After a rebase or fixes, git range-diff shows how each commit changed between two versions of a branch, so the agent does not review everything again. `REPORTED`
105. [`cross-git-sparse-checkout-scope`](tips/cross-git-sparse-checkout-scope.md) — A sparse worktree checks out the selected folders plus files in the root and parent folders, so searches and listings stay small. `REPORTED`

## The maintenance problem

This guide has a half-life measured in weeks. Review vendor docs and CLI help monthly, and immediately after a model, cache, profile, or subagent release. Re-run the five benchmark families quarterly or when defaults change. Every numerical update must preserve raw runs, version, billing mode, prompt, fixture, median, range, and correctness.

The concrete watchlist is in [`CHANGELOG_WATCH.md`](CHANGELOG_WATCH.md). Machine-readable claims live in [`research/findings.json`](research/findings.json); full source decisions are in [`research/sources.md`](research/sources.md). Copy-paste workflows are collected in [`PROMPT_LIBRARY.md`](PROMPT_LIBRARY.md).

## Primary sources

- [Claude Code cost guide](https://code.claude.com/docs/en/costs), [subagents](https://code.claude.com/docs/en/sub-agents), [prompt caching](https://code.claude.com/docs/en/prompt-caching), and [MCP](https://code.claude.com/docs/en/mcp), accessed 2026-08-21.
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), [advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), [non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), and [pricing](https://learn.chatgpt.com/docs/pricing), accessed 2026-08-21.
- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), used with its stated task/repository limits.
- [Antigravity CLI reference](https://antigravity.google/docs/cli/reference), [models](https://antigravity.google/docs/models), [pricing](https://antigravity.google/pricing) and the [Antigravity CLI changelog](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md).

The complete dated ledger, contradiction log, and excluded claims are in [`research/sources.md`](research/sources.md).
