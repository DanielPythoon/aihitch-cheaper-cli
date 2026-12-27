---
id: cc-reasoning-inline-ultrathink
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Jednorázovou složitost řeš přes ultrathink místo přepínání effortu"
---
# Escalate one turn with ultrathink instead of flipping effort

**What it fixes**: Raising global session effort wastes reasoning output on every routine turn of the session.

**In Czech**: Drž nižší základní effort a hluboké uvažování vyvolej jen v jednom náročném kroku.

**Why it works**: The word ultrathink asks for deeper reasoning on that turn without changing the session effort. Typed in the prompt on Opus 5.5+, Sonnet 5.5+, Haiku 5.5 or Fable 5.1+ (terminal 2.1.311+), it also raises that turn to xhigh unless the level is already higher or a cap blocks it; elsewhere it only adds an instruction.

**Do this**

1. Start routine sessions on low or medium effort.
2. Include ultrathink only in the specific architectural or root-cause prompt.
3. Watch /usage or output token counts to verify restraint.

```text
ultrathink: trace why the webhook signature check fails only under retries.
```

**What it costs you**: Using ultrathink habitually eliminates the saving.

**How to verify it worked**: Compare reasoning/output tokens on normal turns versus the escalated turn.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), tier A, accessed 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), tier A, accessed 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), tier A, accessed 2026-12-27
