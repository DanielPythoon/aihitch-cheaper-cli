---
id: cross-parallel-small-batches
tool: cross-tool
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.238 and Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Paralelizuj jen nezávislou práci v malých batchích"
---
# Parallelize only independent work in small batches

**What it fixes**: Large agent families optimize speed while hiding aggregate usage.

**In Czech**: Fan-out zkrátí wall time, ale každý worker dostane vlastní context a může duplikovat hledání.

**Why it works**: Claude Code subagents start with their own context (forks excepted). Codex MultiAgentV2 subagents inherit the parent history by default; fork_turns=none starts them fresh. Cache warm-up and concurrency limits make the cost non-linear.

**Do this**

1. Split by independent evidence domain, not arbitrary file count.
2. Warm shared prefixes where applicable.
3. Cap concurrency and aggregate every worker's usage.

```text
Use the smallest worker set that covers mutually exclusive scopes, with explicit stop conditions and a shared output schema.
```

**What it costs you**: Small batches may be slower than maximum fan-out.

**How to verify it worked**: Compare aggregate cost/credits, wall time, duplicate files read, and accepted-result quality against sequential execution.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Anti-pattern caught**: Parallelizing dependent work duplicates context and creates merge/reconciliation turns.

**Sources**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-12-27
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), tier A, accessed 2026-12-27
- [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), tier A, accessed 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-12-27
- [Codex source: multi-agent tool spec (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/core/src/tools/handlers/multi_agents_spec.rs), tier A, accessed 2026-12-27
