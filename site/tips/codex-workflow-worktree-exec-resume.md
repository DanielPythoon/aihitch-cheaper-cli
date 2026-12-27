---
id: codex-workflow-worktree-exec-resume
tool: codex-cli
category: workflow
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0–0.172.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Izoluj větve přes --worktree, --output-schema a codex review"
---
# Isolate branches with --worktree, --output-schema, and codex review

**What it fixes**: Mixing implementation, diff review, and unrelated fixes in one thread bloats history and triggers premature compaction.

**In Czech**: Hlavní vlákno nezahltíš, když paralelní práci dáš do --worktree, revize přes codex review a navázání přes codex exec resume.

**Why it works**: --worktree separates git state; codex review runs non-interactive checks; codex exec resume (0.172.0+) restores sandbox and working dir.

**Do this**

1. Launch parallel tasks with codex --worktree.
2. Run codex review on dirty trees instead of pasting git diff into chat.
3. Use codex exec with --output-schema and -o result.json for machine-checkable automation.

```text
codex review --uncommitted
codex exec --output-schema schema.json -o result.json 'Audit diff'
```

**What it costs you**: Each --worktree session warms its own context.

**How to verify it worked**: Confirm result.json matches schema and main session context remained untouched.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees), tier A, accessed 2026-12-27
- [Codex source: shared CLI options (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/utils/cli/src/shared_options.rs), tier A, accessed 2026-12-27
- [Codex code review](https://learn.chatgpt.com/docs/code-review), tier A, accessed 2026-12-27
- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), tier A, accessed 2026-12-27
- [Codex CLI releases](https://github.com/openai/codex/releases), tier A, accessed 2026-12-27
