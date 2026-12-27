---
id: cc-routing-opusplan
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: "Claude Code 2.1.354+ (resolves to Opus 5.6 and Sonnet 5.6 on the Anthropic API)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Plánuj na Opusu, prováděj na Sonnetu přes opusplan"
---
# Plan on Opus, execute on Sonnet with opusplan

**What it fixes**: Running a whole task on Opus pays premium rates for routine edits; running it all on Sonnet can weaken the design step.

**In Czech**: Alias opusplan použije Opus v plan mode a Sonnet pro provedení. Drahý model dělá jen část náročnou na uvažování.

**Why it works**: opusplan resolves to Opus during plan mode and Sonnet during execution. Each plan-mode toggle is therefore a model switch and starts a fresh cache. Since 2.1.326 automatic compaction in plan mode uses the model that is answering, so under opusplan it can run on Opus and cost more.

**Do this**

1. Start with claude --model opusplan.
2. Plan once, approve, then let Sonnet execute.
3. Avoid toggling plan mode back and forth; each toggle rebuilds the cache.

```text
claude --model opusplan
```

**What it costs you**: Frequent plan-mode toggles cost more than they save.; Hard implementation steps may still need Opus; escalate deliberately.

**How to verify it worked**: Check /usage per-model tokens: Opus should appear only for planning turns.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
- [Claude Code CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md), tier A, accessed 2026-12-27
