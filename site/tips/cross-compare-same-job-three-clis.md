---
id: cross-compare-same-job-three-clis
tool: cross-tool
category: workflow
evidence: VERIFIED
applies_from: "Cross-tool 2026-11-29"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: new
title_cs: "Znej stejnou páku ve všech třech CLI"
---
# Know the equivalent control in all three CLIs

**What it fixes**: A habit that saves tokens in one tool is silently missing after you switch.

**In Czech**: Pravidla, pohled na kontext, úroveň uvažování, zhuštění, limity subagentů a headless režim mají Claude Code, Codex i Vibe, jen pod jinými jmény.

**Why it works**: Each tool has its own file, command and key; a config copied across tools does nothing.

**Do this**

1. Open the comparison table in the Start here guide.
2. Set the equivalent in every tool you use.
3. Do not copy keys between tools.

```text
Claude Code: CLAUDE.md, /context, /effort, /compact, claude -p
Codex: AGENTS.md, codex debug prompt-input, model_reasoning_effort, /compact, codex exec
Vibe: AGENTS.md, /context, /thinking, /compact, vibe -p
```

**What it costs you**: No material trade-off beyond verification time was identified.

**How to verify it worked**: For each row, run the command in the tool and confirm it exists on your version.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), tier A, accessed 2026-12-27
- [Codex CLI documentation](https://learn.chatgpt.com/docs/codex/cli), tier A, accessed 2026-12-27
- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), tier A, accessed 2026-12-27
