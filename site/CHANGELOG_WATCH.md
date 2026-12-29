# Changelog watchlist

Watchlist created 2026-08-21, Antigravity CLI added 2026-11-29, last reviewed 2026-12-27. Maintained by AI HITCH; changes are tracked in this repository. A dated guide without a maintainer is already stale.

## After 3 January 2027

Remove the holiday limits box from both field guides and both Start here pages.

## Weekly: five-minute release skim

### Claude Code

- [Claude Code releases](https://github.com/anthropics/claude-code/releases)
- [Claude Code CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)
- [Claude Code release Atom feed](https://github.com/anthropics/claude-code/releases.atom)
- [CHANGELOG commit Atom feed](https://github.com/anthropics/claude-code/commits/main/CHANGELOG.md.atom)

Flag any entry containing: `model`, `effort`, `Explore`, `Plan`, `subagent`, `agent team`, `cache`, `compact`, `context`, `MCP`, `Tool Search`, `output style`, `usage`, `cost`, `statusline`, `CLAUDE.md`, `skill`, `hook`, or a slash-command change.

### Codex CLI

- [Codex releases](https://github.com/openai/codex/releases)
- [Codex repository](https://github.com/openai/codex)
- [Codex release Atom feed](https://github.com/openai/codex/releases.atom)

Flag any entry containing: `model`, `reasoning`, `profile`, `config`, `compact`, `context`, `cached input`, `usage`, `exec`, `JSONL`, `MCP`, `AGENTS.md`, `subagent`, `thread`, `concurrency`, or `pricing`.

### Grok Build, DeepSeek, Copilot CLI, Gemini CLI, OpenCode

- [Grok Build: what is new](https://docs.grok.com/build/whats-new)
- [DeepSeek API docs](https://api-docs.deepseek.com/)
- [Copilot CLI changelog](https://github.com/github/copilot-cli/blob/main/changelog.md)
- [Gemini CLI releases](https://github.com/google-gemini/gemini-cli/releases)
- [OpenCode releases](https://github.com/anomalyco/opencode/releases)

### Antigravity CLI

- [Antigravity CLI changelog](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md)
- `agy changelog` in the terminal shows the same notes for the installed version.

Flag any entry containing: `model`, `effort`, `thinking`, `compact`, `conversation`, `rewind`, `fork`, `rules`, `MCP`, `hook`, `subagent`, `swarm`, `headless`, `usage`, `quota`, or `pricing`.

## Monthly: primary-document diff

Re-open, do not rely on a search snippet:

### Claude and Anthropic

- [Cost guide](https://code.claude.com/docs/en/costs)
- [Subagents](https://code.claude.com/docs/en/sub-agents)
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching)
- [Anthropic API prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [MCP and Tool Search](https://code.claude.com/docs/en/mcp)
- [Memory / CLAUDE.md](https://code.claude.com/docs/en/memory)
- [Skills](https://code.claude.com/docs/en/skills)
- [Interactive commands](https://code.claude.com/docs/en/commands)
- [Claude pricing](https://claude.com/pricing)

Verify these claims explicitly:

1. Does Explore still inherit, and is the Opus ceiling unchanged?
2. Does `CLAUDE_CODE_SUBAGENT_MODEL` keep the same precedence and `inherit` semantics?
3. Are `model` and `effort` still valid subagent frontmatter fields?
4. Are Tool Search defaults, thresholds, and environment controls unchanged?
5. Are subscription/API/subagent cache TTLs and price multipliers unchanged?
6. Do `/btw`, `/autocompact`, `/rewind`, `/context`, `/usage`, and `/doctor` still exist with the stated behavior?
7. Does the status line still expose the documented context/cache/cost fields?
8. Did model aliases, plan limits, or regional prices change?

### Codex and OpenAI

- [Configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference)
- [Basic configuration](https://learn.chatgpt.com/docs/config-file/config-basic)
- [Advanced configuration and profiles](https://learn.chatgpt.com/docs/config-file/config-advanced)
- [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- [Non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode)
- [Codex pricing and plan limits](https://learn.chatgpt.com/docs/pricing)

Verify these claims explicitly:

1. Are profiles still separate `$CODEX_HOME/<name>.config.toml` files selected by `--profile`?
2. Are `model_reasoning_effort` and `plan_mode_reasoning_effort` still current?
3. Are `model_auto_compact_token_limit` and its scope unchanged?
4. Are `[agents]` model, effort, and concurrency keys unchanged?
5. Is the default `project_doc_max_bytes` still 32 KiB, and is instruction precedence unchanged?
6. Does `codex exec --json` still emit the four usage categories used by the harness?
7. Did current model tier names, supported effort levels, credit rates, API prices, or plan inclusion change?

### Mistral Vibe

The cards were checked against one pinned commit of the official repository. Compare the current version of these files:

- [Changelog](https://github.com/mistralai/mistral-vibe/blob/main/CHANGELOG.md)
- [Programmatic mode](https://github.com/mistralai/mistral-vibe/blob/main/docs/programmatic-mode.md)
- [Configuration schema](https://github.com/mistralai/mistral-vibe/blob/main/vibe/core/config/vibe_schema.py)

Verify these claims explicitly:

1. Does `--max-price` still need model prices to limit anything?
2. Is the default subagent limit unchanged?
3. Are the thinking levels and `/context`, `/compact`, `/clear` unchanged?

## Issue filters: use as leads, not truth

- [Claude Code cache/cost/compact issues](https://github.com/anthropics/claude-code/issues?q=is%3Aissue%20is%3Aopen%20cache%20OR%20cost%20OR%20token%20OR%20compact)
- [Claude Code subagent/model issues](https://github.com/anthropics/claude-code/issues?q=is%3Aissue%20is%3Aopen%20subagent%20OR%20Explore%20OR%20model)
- [Codex cache/compact/token issues](https://github.com/openai/codex/issues?q=is%3Aissue%20is%3Aopen%20cache%20OR%20compact%20OR%20token)
- [Codex config/profile issues](https://github.com/openai/codex/issues?q=is%3Aissue%20is%3Aopen%20config%20OR%20profile%20OR%20reasoning)
- [Codex subagent/concurrency issues](https://github.com/openai/codex/issues?q=is%3Aissue%20is%3Aopen%20subagent%20OR%20concurrency%20OR%20thread)

An issue is `REPORTED` until current docs, code/help output, or a local reproduction confirms it. Record CLI version, operating system, billing mode, and issue state. Do not quote one dramatic session as an incidence rate.

## Quarterly: rerun the benchmark suite

Rerun M1–M4 and CX1 from [`research/measurements.md`](research/measurements.md) when no event trigger has already forced an earlier run.

Before running:

- set a dollar or plan-capacity budget;
- regenerate the fixture with the committed generator;
- record both CLI versions and model identifiers;
- record instruction files, MCP set, environment controls, profile, effort, and billing mode;
- interleave baseline/variant order if the harness supports it;
- keep at least three runs per side;
- preserve raw JSON/JSONL;
- apply the same correctness rubric blind to variant.

Do not overwrite old raw data. Store a dated sibling set such as `raw_claude_runs_2026-11-21.jsonl` and link it from a dated section in `measurements.md`.

## Immediate revalidation triggers

Do not wait for the monthly review after any of these:

- a default model changes;
- a model alias resolves differently;
- a cache TTL, write/read rate, or cache-key rule changes;
- Explore/Plan/subagent inheritance or caps change;
- Tool Search or MCP loading defaults change;
- compact/autocompact behavior changes;
- a usage field disappears or changes meaning;
- Codex profile or config schema changes;
- a new major CLI version is installed;
- plan prices, included usage, credit rates, or API prices change;
- a reproduced bug causes repeated compaction, rereads, or unbounded fan-out.

## Update procedure

1. Change the claim in `scripts/build_findings.py`, not only in a guide.
2. Add or replace a dated source object; never silently rewrite the verification date.
3. Regenerate `research/findings.json` and every card.
4. Update both guides by the same stable ID. Adapt the Czech explanation and price context; do not mechanically translate it.
5. If a number changes, add raw runs and the full conditions to `site/research/measurements.md`.
6. Move a claim from `VERIFIED` to `REPORTED` or remove it if primary evidence disappears.
7. Run the validation commands below.
8. Add a one-paragraph change note with date, versions, changed IDs, and reviewer.

Validation commands, run from the repository root:

```bash
python3 scripts/build_findings.py
node scripts/check.mjs
jq -s -e 'length == 27 and all(.[]; .quality_pass == true)' \
  site/research/raw_claude_answers.jsonl >/dev/null
rg -n 'UNVERIFIED|REPORTED|verified_on|tool_versions' site/research/findings.json
claude --version
codex --version
agy --version
vibe --version
```

## Current high-risk claims

As of 2026-12-27, review these first because they are most likely to age:

- `cc-routing-explore-haiku`: inheritance and model caps changed recently.
- `cc-routing-subagent-effort`: per-agent effort is a current, relatively new capability.
- `cc-context-btw-side-question` and `cc-context-autocompact`: recent slash commands.
- `cc-cache-respect-ttl`: cache policy directly affects economics.
- `codex-profiles-v2`: profile format already changed once at 0.134.0.
- `codex-compaction-key`: schema names and scopes are version-sensitive.
- `codex-model-routing`: model names and prices are inherently temporary.
- `codex-context-stop-runaway`: issue-derived and only `REPORTED`.
- `cc-context-cap-1m`, `cc-tools-web-search-cap` and `cc-delegation-cap-fanout`: default windows and caps have changed between releases.
- `codex-config-path` and `codex-reasoning-exec-effort-flag`: `-c` is deprecated since 0.175.
- `vibe-budget-price-limit-needs-prices` and `vibe-cache-cached-input-price`: the example prices are temporary.
- `cross-ccusage` and `cross-router-caution`: third-party schemas, security posture, and compatibility can drift independently of both vendors.
