# Cheaper CLI Sessions: a measured field guide for Claude Code and Codex

Verified 21 August 2026 on Claude Code 2.1.238 and Codex CLI 0.149.0. Product defaults change quickly; every recommendation below has a stable card ID, an evidence tier, a version note, a trade-off, and a verification step in [`tips/`](tips/).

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
4. **Choose the posture before the first large turn.** Ordinary implementation starts on Sonnet or an appropriate Codex mid-tier model; deterministic lookup gets low effort. Do not flip model and effort repeatedly in a warm session.
5. **Audit always-on instructions.** Keep commands, boundaries, and non-obvious conventions. Move procedures to skills or path-scoped files. “No instructions” is not the goal; high signal per always-on byte is.

If you only do those five things, you will catch the largest avoidable classes without redesigning your workflow.

### How to read the labels

`VERIFIED` means the named command, setting, mechanism, or preserved local result is supported by current primary evidence. It does not mean every reader will save the same percentage. `REPORTED` means an original paper, repository, or issue documents the behavior, but this project did not reproduce its cost outcome. `Benchmarked` means at least three baseline and three variant runs under the protocol; `measured` would mean a weaker single run, and no headline relies on one. `Unquantified` is deliberate: the mechanism is real, but repository size, model choice, cache state, and retries make a universal number dishonest. Open the linked card before copying a setting; its version range and verification step are part of the recommendation.

## Claude Code field cards

### Model routing and reasoning

1. [`cc-routing-explore-haiku`](tips/cc-routing-explore-haiku.md) — Since 2.1.198, built-in Explore inherits the session model. A project agent named Explore can pin routine read-only search to Haiku. Our small Sonnet-parent benchmark lowered median API-equivalent cost 11.3%; the answer remained correct. Haiku can still miss abstraction-heavy code, and a Haiku parent has little to save.
2. [`cc-routing-subagent-env`](tips/cc-routing-subagent-env.md) — `CLAUDE_CODE_SUBAGENT_MODEL=haiku` provides a process-wide ceiling for eligible workers. It has high precedence, so unset it before complex delegated reasoning.
3. [`cc-routing-subagent-effort`](tips/cc-routing-subagent-effort.md) — Current agent frontmatter supports `effort: low`. Pair it with a read-only locator rather than lowering every worker indiscriminately.
4. [`cc-routing-sonnet-default`](tips/cc-routing-sonnet-default.md) — Start bounded implementation on Sonnet and escalate on evidence: ambiguity, failed diagnosis, or architectural coupling. An automatic Opus-first rule is expensive; an automatic cheap-first rule can be equally bad after retries.
5. [`cc-reasoning-low-simple`](tips/cc-reasoning-low-simple.md) — Thinking tokens are output. Launch deterministic tasks with `--effort low`, but choose the setting before a cache-sensitive phase because changing effort invalidates the next cache hit.

### Context and cache economics

6. [`cc-context-clear-unrelated`](tips/cc-context-clear-unrelated.md) — Save a short handoff, then `/clear` before an unrelated objective. A generated compact summary still carries the previous task.
7. [`cc-context-compact-breakpoint`](tips/cc-context-compact-breakpoint.md) — Compact after a coherent phase and tell the summarizer exactly which files, failures, decisions, and next actions must survive. Compaction itself costs tokens.
8. [`cc-context-rewind-branch`](tips/cc-context-rewind-branch.md) — Rewind a failed detour instead of summarizing it into the future. Copy any valuable finding first.
9. [`cc-context-btw-side-question`](tips/cc-context-btw-side-question.md) — Use `/btw` for disposable questions that should not enter main history. Keep implementation decisions in the durable thread.
10. [`cc-context-audit`](tips/cc-context-audit.md) — `/context` tells you whether history, instructions, files, or tools dominate. Optimize the measured category.
11. [`cc-context-autocompact`](tips/cc-context-autocompact.md) — Make `/autocompact` an intentional policy for long runs and keep a handoff before autonomous work.
12. [`cc-context-doctor`](tips/cc-context-doctor.md) — `/doctor` can surface unused context contributors and bloated instruction material. Review its suggestions; do not apply them blindly.
13. [`cc-cache-stable-prefix`](tips/cc-cache-stable-prefix.md) — Model, effort, fast mode, tool definitions, and system instructions shape the cache key. Stable productive phases are valuable.
14. [`cc-cache-serial-warmup`](tips/cc-cache-serial-warmup.md) — Concurrent cold API requests cannot reuse a write that has not begun returning. Warm shared context once, then launch a bounded independent batch.
15. [`cc-cache-new-session-after-upgrade`](tips/cc-cache-new-session-after-upgrade.md) — An upgrade can change the system prefix. A concise handoff into a new session may beat resuming a long pre-upgrade thread cold.
16. [`cc-cache-respect-ttl`](tips/cc-cache-respect-ttl.md) — Current Claude Code uses a one-hour cache for a subscription main session, five minutes for API-style sessions, and five minutes for subagents. Batch related API work, but never rush human review merely to preserve a hit.

### Instructions, tools, and reading

17. [`cc-instructions-lean-claude-md`](tips/cc-instructions-lean-claude-md.md) — Official guidance targets fewer than 200 lines. Keep facts that prevent rediscovery; delete duplicated prose. Controlled research suggests good repository instructions can reduce runtime, so “delete CLAUDE.md” is not this tip.
18. [`cc-instructions-skills`](tips/cc-instructions-skills.md) — Move a long procedure into an on-demand skill. The body loads when used and then remains in that session, so concise skills still matter.
19. [`cc-instructions-path-rules`](tips/cc-instructions-path-rules.md) — Scope frontend, database, and release rules to relevant paths rather than charging every task for every domain.
20. [`cc-tools-tool-search`](tips/cc-tools-tool-search.md) — Keep Tool Search enabled. In three trivial Haiku runs, disabling it produced a 6.3-times higher median than default behavior because definitions loaded up front and cache conditions worsened.
21. [`cc-tools-trim-mcp`](tips/cc-tools-trim-mcp.md) — Remove irrelevant servers. A strict empty MCP configuration lowered the median 72% in the same one-turn fixture, with a wide baseline range. The valid claim is “irrelevant tools have a cost,” not “everyone saves 72%.”
22. [`cc-tools-code-intelligence`](tips/cc-tools-code-intelligence.md) — A language-aware definition/reference jump can replace repeated grep-read-guess loops. It is weak on generated and highly dynamic code.
23. [`cc-tools-filter-output`](tips/cc-tools-filter-output.md) — Preserve exit status, errors, warnings, and a small tail; store the full log outside the prompt. Blind truncation can remove the cause.
24. [`cc-reading-targeted`](tips/cc-reading-targeted.md) — Search first and open the justified file set. Our targeted variant cut median cost 37.1% and median turns in half, with every answer correct. Reported context traffic rose through cache reads, so this is not marketed as a raw-token saving.
25. [`cc-reading-skeleton`](tips/cc-reading-skeleton.md) — Map paths, signatures, imports, and callers before full bodies. This remains `REPORTED`: staged reading can add turns and dynamic dependencies can escape the map.

### Output, automation, and delegation

26. [`cc-output-concise`](tips/cc-output-concise.md) — A precise answer contract improves usability, but benchmark the whole loop. Our under-40-word variant had lower median cost yet more median output tokens and turns. The mechanism did not hold cleanly.
27. [`cc-workflow-headless-json`](tips/cc-workflow-headless-json.md) — Use `claude -p --output-format json` for fixed jobs and preserve raw records. Structured output eliminates terminal scraping and prompt drift.
28. [`cc-workflow-plan-complex`](tips/cc-workflow-plan-complex.md) — Plan migrations, risky architecture, and ambiguous multi-file work. Directly execute obvious bounded changes. Measure total accepted attempts, not ceremony.
29. [`cc-delegation-isolate-verbose`](tips/cc-delegation-isolate-verbose.md) — Put broad research in a separate worker and return a short evidence packet with paths and uncertainty. The worker still pays for its own window.
30. [`cc-delegation-cap-fanout`](tips/cc-delegation-cap-fanout.md) — Small, non-overlapping fan-out buys latency. Official guidance estimates agent teams can use roughly seven times a standard session in plan mode; aggregate every worker.
31. [`cc-measure-usage`](tips/cc-measure-usage.md) — Repeat a fixed task at least three times and separate API cost from subscription capacity.
32. [`cc-measure-statusline`](tips/cc-measure-statusline.md) — Make context, cache, cost estimate, and limits visible without an extra model message.

## Measured, not estimated

The complete protocol and raw ranges are in [`research/measurements.md`](research/measurements.md). Five experiment families covered six published recommendations:

| Experiment | Baseline | Variant | Honest result |
|---|---:|---:|---|
| MCP surface | $0.0110 median | $0.0031 empty MCP | 72.0% lower on a tool-free one-turn task; wide baseline range. |
| Tool Search | $0.0110 default | $0.0691 disabled | Failed: disabled was 6.3x the default median. |
| Concise contract | $0.0268 | $0.0176 | Mixed: lower dollar median, but more median output and turns. |
| Targeted read | $0.0286 | $0.0180 | 37.1% lower cost, half the turns, all correct; more reported cache traffic. |
| Haiku finder | $0.0906 inherited Sonnet | $0.0803 pinned Haiku | 11.3% lower, all correct on an easy fixture. |
| Codex effort | 528 output / 139 reasoning at max | 374 / 0 at low | Usage signal only: one separate low sample was correct, but the nine-run loop did not preserve answer texts. |

Every comparison has three runs per variant. Five Claude tips have preserved answer-level quality checks; the Codex effort row does not and must be rerun before it becomes a validated saving. The sample is too small for a universal forecast. Its value is falsification: it caught attractive stories that raw final-answer length would have hidden.

### Tips that didn't hold up

- `ENABLE_TOOL_SEARCH=false` did not reduce startup cost; it produced a 6.3-times higher median in M1.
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

33. [`codex-config-path`](tips/codex-config-path.md) — Put Codex keys in Codex TOML and use `-c key=value` for one controlled override.
34. [`codex-reasoning-effort`](tips/codex-reasoning-effort.md) — Our nine-run telemetry put low median output 29.2% below max. The loop failed to preserve those answers; only a separate low sample is quality-auditable. Re-run with a correctness rubric before adopting the saving.
35. [`codex-plan-effort`](tips/codex-plan-effort.md) — `plan_mode_reasoning_effort` is a real separate key. A stronger plan does not require every execution turn to use the same effort.
36. [`codex-profiles-v2`](tips/codex-profiles-v2.md) — Build `fast`, `default`, and `deep` profile files. Treat old inline profile examples as outdated.
37. [`codex-model-routing`](tips/codex-model-routing.md) — Current Luna/Terra/Sol tiers have different plan-credit and API economics. Route deterministic work to the smallest validated tier; names and prices need monthly review.
38. [`codex-subagent-defaults`](tips/codex-subagent-defaults.md) — `[agents]` can set a smaller default subagent model and lower reasoning effort independently of the parent.
39. [`codex-subagent-cap`](tips/codex-subagent-cap.md) — Set `max_threads` so a broad delegation prompt cannot spawn an unbounded bill or quota drain.

### Context, tools, and instructions

40. [`codex-compaction-key`](tips/codex-compaction-key.md) — The current key is `model_auto_compact_token_limit`, with a documented scope. Keep the default until telemetry justifies a number; the card leaves the schematic setting commented.
41. [`codex-reading-skeleton`](tips/codex-reading-skeleton.md) — Map symbols and callers before full bodies, then test against broad-read correctness. Evidence remains `REPORTED`.
42. [`codex-tools-trim-mcp`](tips/codex-tools-trim-mcp.md) — Keep the MCP set specific to the profile and workflow; current official pricing guidance explicitly recommends fewer servers for longer limits.
43. [`codex-instructions-lean-agents`](tips/codex-instructions-lean-agents.md) — Keep exact commands and constraints, remove duplication, and scope rules down the tree.
44. [`codex-instructions-byte-cap`](tips/codex-instructions-byte-cap.md) — Codex layers AGENTS.md files root-to-directory under a default combined 32 KiB budget. Nearer files override earlier guidance.
45. [`codex-context-stop-runaway`](tips/codex-context-stop-runaway.md) — A current issue reports a 5.9-hour, 74-compaction failure. It is not a rate, but it justifies a stop condition for repeated compact-and-reread loops.

### Measurement

46. [`codex-measure-status`](tips/codex-measure-status.md) — `/status` tracks plan capacity; do not convert it into an invented invoice.
47. [`codex-measure-exec-json`](tips/codex-measure-exec-json.md) — `codex exec --json` produces input, cached input, output, and reasoning telemetry per completed turn.

## Cross-tool practices

48. [`cross-measure-correct-solve`](tips/cross-measure-correct-solve.md) — Freeze a fixture and acceptance rubric; publish median, range, cache fields, and accepted runs.
49. [`cross-ccusage`](tips/cross-ccusage.md) — ccusage can aggregate local Claude and Codex logs. It is third-party software and its dollar figures are estimates, not invoices.
50. [`cross-router-caution`](tips/cross-router-caution.md) — A provider router is a security and policy project. No universal copy-paste recommendation is responsible.
51. [`cross-handoff-file`](tips/cross-handoff-file.md) — Before changing session or CLI, write objective, decisions, changed files, tests, risks, and next actions rather than replaying the whole chat.
52. [`cross-no-naive-truncation`](tips/cross-no-naive-truncation.md) — A 2,848-run study found a tested raw-output reduction increased paired reconstructed cost and hurt correctness. Preserve evidence and cache structure.
53. [`cross-parallel-small-batches`](tips/cross-parallel-small-batches.md) — Parallelize independent scopes in the smallest useful bounded batch, with stop conditions and aggregate accounting.

## The maintenance problem

This guide has a half-life measured in weeks. Review vendor docs and CLI help monthly, and immediately after a model, cache, profile, or subagent release. Re-run the five benchmark families quarterly or when defaults change. Every numerical update must preserve raw runs, version, billing mode, prompt, fixture, median, range, and correctness.

The concrete watchlist is in [`CHANGELOG_WATCH.md`](CHANGELOG_WATCH.md). Machine-readable claims live in [`research/findings.json`](research/findings.json); full source decisions are in [`research/sources.md`](research/sources.md). Copy-paste workflows are collected in [`PROMPT_LIBRARY.md`](PROMPT_LIBRARY.md).

## Primary sources

- [Claude Code cost guide](https://code.claude.com/docs/en/costs), [subagents](https://code.claude.com/docs/en/sub-agents), [prompt caching](https://code.claude.com/docs/en/prompt-caching), and [MCP](https://code.claude.com/docs/en/mcp), accessed 2026-08-21.
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), [advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), [non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), and [pricing](https://learn.chatgpt.com/docs/pricing), accessed 2026-08-21.
- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), used with its stated task/repository limits.

The complete dated ledger, contradiction log, and excluded claims are in [`research/sources.md`](research/sources.md).
