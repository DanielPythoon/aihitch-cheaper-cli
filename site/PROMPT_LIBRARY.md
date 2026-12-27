# Prompt library: cost-aware Claude Code and Codex workflows

First verified 2026-08-21; model names, settings and precedence rules rechecked against the cards on 2026-12-27. These blocks are operating procedures, not guaranteed savings. Run configuration prompts in read-only/review mode first, inspect every diff, and preserve a rollback. Model names, keys, and CLI behavior should be rechecked against current vendor documentation before reuse.

## 1. Install a small family of read-only Claude agents

**Use when:** a repository repeatedly needs bounded lookup, call mapping, test discovery, configuration review, documentation research, or risk review.

**Expect:** six reusable roles with explicit tools, model, effort, output contract, and stop condition. Invoke only the role needed. Do not launch all six by default.

**Watch for:** project agents can override built-in agents with the same name. Haiku may miss unconventional code. A worker still consumes its own context. `CLAUDE_CODE_SUBAGENT_MODEL` alone does not override a frontmatter `model`; with `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (2.1.257+) it does.

Copy each block into the named file under `.claude/agents/`.

### `.claude/agents/locator.md`

```markdown
---
name: locator
description: Finds files and symbols for one bounded repository question
tools: Read, Grep, Glob
model: haiku
effort: low
---
Search read-only. Return at most 8 bullets with path:line evidence. State the
query terms used, any ambiguity, and whether a stronger model should verify the
result. Stop after the evidence answers the question; do not scan unrelated
directories and do not edit.
```

### `.claude/agents/caller-map.md`

```markdown
---
name: caller-map
description: Maps definitions, direct callers, and public entry points
tools: Read, Grep, Glob
model: haiku
effort: low
---
Given one symbol, locate its definition, direct callers, and public entry
points. Return a compact edge list with path:line evidence and mark any dynamic
dispatch you cannot resolve. Do not explain unrelated implementation and do not
edit.
```

### `.claude/agents/test-finder.md`

```markdown
---
name: test-finder
description: Locates the smallest relevant test set and fixtures
tools: Read, Grep, Glob
model: haiku
effort: low
---
Find tests, fixtures, and test commands relevant to the named behavior. Return
paths, test names, and the narrowest justified command. Do not run commands and
do not edit. If no direct test exists, say so rather than listing the full test
suite.
```

### `.claude/agents/config-auditor.md`

```markdown
---
name: config-auditor
description: Finds duplicated, stale, or overly broad agent instructions
tools: Read, Grep, Glob
model: haiku
effort: low
---
Audit only CLAUDE.md, .claude/, AGENTS.md, and .codex/ files in scope. Return:
always-on bytes, duplicates, contradictions, obsolete keys, and proposed moves
to path-scoped rules or skills. Cite every finding. Do not reveal credential
values and do not edit.
```

### `.claude/agents/docs-researcher.md`

```markdown
---
name: docs-researcher
description: Verifies one product claim against primary documentation
tools: Read, Grep, Glob, WebSearch, WebFetch
model: sonnet
effort: medium
---
Verify one claim. Use vendor documentation first, then original issues or
research only if needed. Return the exact current path/key/command, minimum
version if known, URL, access date, contradiction, and confidence. Quote no more
than necessary. Do not edit.
```

### `.claude/agents/risk-reviewer.md`

```markdown
---
name: risk-reviewer
description: Reviews one proposed change for correctness, security, and policy risk
tools: Read, Grep, Glob
model: sonnet
effort: medium
---
Review the named change without editing. Check acceptance criteria, likely
regressions, credential exposure, external data flow, and rollback. Return only
material findings ordered by severity, with path:line evidence. If nothing is
material, say that explicitly.
```

Verification prompt after installation:

```text
Use only the locator agent. Find the implementation of [KNOWN SYMBOL] and return
its file plus direct caller. Do not edit. After it finishes, report which model
the worker used and whether its evidence was sufficient. Do not launch another
agent unless the result is ambiguous.
```

## 2. Audit my current session for waste

**Use when:** context grows unexpectedly, a limit approaches, or the agent repeats reads.

**Expect:** ranked, evidence-backed causes rather than generic cost tips.

**Watch for:** a model cannot reconstruct native usage fields you do not provide. Run `/context`, `/usage`, or `/status` first and paste the output with secrets redacted.

```text
Audit this session for avoidable cost or quota use. Do not change files or
configuration.

Inputs I will provide:
- CLI and version:
- billing mode: API / individual subscription / enterprise
- model and effort:
- native /context, /usage, /status, or JSON telemetry:
- enabled MCP servers and agent count:
- task objective and acceptance result:

Return a table with: observed evidence, likely mechanism, confidence, smallest
reversible change, trade-off, and one measurement that would confirm it. Rank by
expected cost per correct result, not raw token count. Separate cache creation,
cache read, ordinary input, output, reasoning, and retries. If the evidence does
not support a numerical saving, label it unquantified. Include a section called
"Claims I cannot establish from these inputs."
```

## 3. Cut CLAUDE.md in half without losing operational facts

**Use when:** CLAUDE.md has become a handbook or exceeds the official target of roughly 200 lines.

**Expect:** a proposed compact root file plus migrations to skills or scoped rules.

**Watch for:** fewer bytes are not success if Claude must rediscover test commands or constraints. Review the semantic coverage table before applying anything.

```text
Audit CLAUDE.md read-only and propose a version at most 50% of its current byte
count. Do not edit yet.

Preserve exactly:
1. commands that cannot be inferred reliably from package/build files,
2. safety or architecture boundaries,
3. non-obvious naming and test conventions,
4. facts whose rediscovery previously caused errors.

Remove or relocate:
- generic advice the model already knows,
- README duplication,
- generated inventories,
- examples that do not constrain behavior,
- procedures better suited to an on-demand skill,
- rules relevant only to one directory.

Return:
A. a coverage matrix mapping every retained fact to its source line;
B. the proposed root CLAUDE.md;
C. proposed skill and path-rule files, with exact destinations;
D. facts dropped and why;
E. a verification checklist using /context, /doctor, and three representative
   repository tasks.

Do not claim token savings until the before/after sessions are measured.
```

Codex variant: replace `CLAUDE.md`, skills, `/context`, and `/doctor` with the applicable layered `AGENTS.md`, `.codex/` configuration, effective-instruction check, and `project_doc_max_bytes` budget.

## 4. Generate cost-safe Claude settings for review

**Use when:** you want a project default without hand-writing unfamiliar JSON keys.

**Expect:** a proposed `.claude/settings.json` diff and separate agent files, validated against the locally installed version.

**Watch for:** a global Haiku override can degrade complex agents; a bare denial of built-in tools can alter tool definitions and cache behavior. Never let the agent overwrite existing settings or print credential values.

```text
Design a minimal, cost-aware Claude Code project configuration for the installed
CLI. Work read-only and return a proposed patch; do not apply it.

First inspect:
- claude --version and claude --help,
- current .claude/settings.json and .claude/agents/ with secret values redacted,
- current /context and /mcp output,
- the project's actual workflows.

Requirements:
- preserve existing security and permission policy;
- keep Tool Search at its supported default/auto behavior;
- do not add eager alwaysLoad tools without evidence;
- place cheap model/effort choices on specific read-only agents rather than
  silently downgrading all delegation;
- do not invent settings keys or environment variables;
- include minimum version, rollback, trade-off, and verification command for
  each change.

Return valid JSON plus any separate agent markdown files. Cite current official
Claude Code documentation for every non-obvious key. Label projected savings
unquantified unless we have repeated local measurements.
```

## 5. Generate three current Codex profiles

**Use when:** you repeatedly switch between fast, ordinary, and deep work.

**Expect:** three v2 files under `$CODEX_HOME`, not obsolete inline profile tables.

**Watch for:** since Codex 0.134.0, `[profiles.fast]` and a top-level `profile` key are legacy syntax. Model names and effort values are model-specific and can change.

```text
Design three Codex CLI v2 profiles for the installed version. Work read-only and
return file contents; do not write them.

Inspect codex --version, codex --help, codex exec --help, the current official
config reference, ~/.codex/config.toml, existing *.config.toml profile files,
and the account's available model list. Redact secrets.

Produce:
- ~/.codex/fast.config.toml for deterministic lookup and small edits,
- ~/.codex/default.config.toml for ordinary implementation,
- ~/.codex/deep.config.toml for architecture and difficult diagnosis.

Use the current separate-file profile format selected by --profile. Consider
model_reasoning_effort, plan_mode_reasoning_effort, task-specific MCP servers,
and [agents] defaults/concurrency. Do not set a custom auto-compaction number
without workload evidence. Explain price/capacity trade-offs for API versus
subscription and give a harmless validation command using --strict-config.
```

Minimal verified shape, for orientation only (model name as of 2026-12-27; check your account's model list):

```toml
# ~/.codex/fast.config.toml
model = "gpt-6-luna"
model_reasoning_effort = "low"
plan_mode_reasoning_effort = "low"

[agents]
default_subagent_model = "gpt-6-luna"
default_subagent_reasoning_effort = "low"
# Example safety ceiling, not a measured optimum.
max_concurrent_threads_per_session = 3
```

Launch with:

```bash
codex --profile fast
```

## 6. Clean an MCP configuration without breaking workflows

**Use when:** `/context` shows tool definitions or many server instructions, or model selection becomes erratic.

**Expect:** keep/remove/conditional-load classification and a reversible patch.

**Watch for:** server names alone are not usage evidence. Authentication may live outside the visible config. Never print tokens, cookies, or headers.

```text
Audit the enabled MCP servers for this project. Read-only: do not disconnect,
edit, authenticate, or call external tools.

For each server, collect without revealing secrets:
- configuration scope and file,
- tools exposed and whether definitions are deferred or always loaded,
- evidence of actual use in the last representative workflows,
- unique capability that built-in tools cannot replace,
- context/caching implication,
- security and rollback requirement.

Classify each as KEEP, CONDITIONAL PROFILE, or REMOVE CANDIDATE. Then propose the
smallest reversible patch for Claude Code and/or Codex separately, using only
keys verified in current primary documentation. Preserve Tool Search for Claude;
do not confuse removing an unused server with ENABLE_TOOL_SEARCH=false.

End with a three-run benchmark plan and a functional test for every retained
workflow. Do not state a percentage saving before those runs exist.
```

## 7. Build a reproducible A/B benchmark

**Use when:** a cost claim is important enough to publish or standardize across a team.

**Expect:** fixed fixture, exact prompts, native telemetry, blind quality rubric, median and range.

**Watch for:** this consumes real API money or subscription capacity. Cache state creates large variance. Run only with an explicit budget and never benchmark on production secrets.

```text
Create a read-only A/B benchmark for this cost hypothesis:
[ONE HYPOTHESIS]

Do not run it yet. Return a harness and review checklist.

Protocol requirements:
1. One deterministic repository fixture and commit.
2. One exact task prompt and machine-checkable acceptance rubric.
3. CLI version, model, effort, billing mode, MCP set, instruction files, and
   cache conditions recorded.
4. Fresh process for every run.
5. At least three baseline and three variant runs in interleaved order.
6. Native raw JSON/JSONL preserved before aggregation.
7. Report ordinary input, cache creation/write, cache read/cached input, output,
   reasoning output, total agent turns, elapsed time, cost or plan capacity, and
   correctness.
8. Median and min-max; no percentage without the raw denominator.
9. A section named "How this result could fail to generalize."
10. A stop budget in dollars or plan credits.

For Claude, use claude -p --output-format json. For Codex, use codex exec --json
with a read-only sandbox. Do not convert subscription telemetry into an invoice.
```

Fixture task used by this guide:

```text
Which function guards discount-code redemption before checkout finalises? Give
file path, function name, and rejection constants.
```

Accepted answer: `src/promo/redeemGuard.ts`, `guardRedemption`, `CODE_EXPIRED`, `CODE_ALREADY_USED`, and `CART_BELOW_MINIMUM`.

## 8. Write a compact cross-session handoff

**Use when:** clearing, compacting, switching model/tool, updating a CLI, or stopping a long run.

**Expect:** durable facts without replaying chat history.

**Watch for:** verify the worktree after handoff; the conversation may have claimed an edit or test that did not complete.

```text
Write HANDOFF.md for a fresh coding-agent session. Do not include chat history or
speculation. Verify repository state before stating facts.

Use exactly these sections:
- Objective and acceptance criteria
- Billing/tool/version context that affects continuation
- Decisions and why
- Changed files with one-line purpose
- Commands run and exact pass/fail state
- Unresolved risks or unknowns
- Next three actions in dependency order
- Things the next agent must not redo

Keep it under 800 words. Cite local paths and commits. Redact credentials. End
with a five-item checklist the receiving agent can verify read-only.
```

## 9. Design a concise output contract without hiding work

**Use when:** the deliverable needs a stable short format.

**Expect:** short visible output plus separate native telemetry for the full agent loop.

**Watch for:** this guide's M2 benchmark produced short answers but more median output tokens and turns. Do not use prose length as the saving metric.

```text
Solve the task normally, but return the final answer in this exact schema:

result: <one sentence>
files: <path list>
verification: <commands and pass/fail>
risks: <none or up to three bullets>

Do not omit a failed test or material uncertainty to satisfy brevity. For the
cost comparison, preserve native session telemetry separately; do not infer
savings from this final block's word count.
```

## 10. Review a proposed router before any installation

**Use when:** someone suggests a third-party provider router to lower API price.

**Expect:** a go/no-go decision framework, not an installation command.

**Watch for:** prompts, source code, credentials, tool arguments, and outputs may cross a new trust boundary. Account and employer terms are specific to the real deployment.

```text
Perform a read-only security, privacy, compatibility, and policy review of this
proposed coding-agent router and provider path. Do not install or authenticate.

Identify:
- every process and network hop that receives prompts, code, credentials, tool
  calls, and outputs;
- logging, retention, telemetry, and data-residency defaults;
- credential scope and storage;
- model identity and feature gaps (tool calls, caching, reasoning, structured
  output, subagents);
- vendor, provider, employer, and repository-policy constraints;
- rollback and incident response;
- a non-sensitive pilot with cost per correct result, not provider token price.

Separate documented facts from inference. A missing answer is a blocker, not a
reason to assume safety.
```
