---
id: cc-routing-explore-haiku
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: ">=2.1.198; benchmarked on 2.1.237"
verified: 2026-08-21
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Připni read-only Explore na Haiku"
---
# Pin read-only Explore work to Haiku

**What it fixes**: Repository search can run on an expensive parent model even when the result is only a file location.

**In Czech**: Explore dnes dědí model session; projektový agent vrátí rutinní hledání na Haiku.

**Why it works**: A project-level agent named Explore with model: haiku overrides the built-in inherited model.

**Do this**

1. Create .claude/agents/explore.md.
2. Restrict it to Read, Grep, and Glob.
3. Use it only for low-risk search and rerun ambiguous searches on the parent model.

```text
---
name: Explore
description: Fast read-only repository search
tools: Read, Grep, Glob
model: haiku
effort: low
---
Locate relevant files and return evidence with paths and line numbers. Do not edit.
```

**What it costs you**: Haiku can miss abstraction-heavy or unusually named code.; On a Haiku parent, inheritance is already cheap.; Haiku 5.5 costs more per token when a prompt exceeds 100K tokens, so very long Explore contexts are not as cheap as the benchmark suggests.

**How to verify it worked**: Run one fixed search through Explore and inspect modelUsage in claude -p --output-format json.

**Savings evidence**: benchmarked; Three runs per variant, Sonnet parent, 27-file fixture, all answers correct; 11.3% lower median, wide run variance.

**Quality gate**: complete

**Sources**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), tier A, accessed 2026-08-21
- [Explore model inheritance documentation issue](https://github.com/anthropics/claude-code/issues/72940), tier B, accessed 2026-08-21
