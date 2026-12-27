---
id: agy-routing-models-by-tier
tool: agy-cli
category: model-routing
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Směruj úkoly podle modelového tieru a jednorázového /model"
---
# Route by model tier and use one-shot /model prompts

**What it fixes**: Running every lookup, commit message, or file summary on a heavy frontier model burns 5-hour or weekly quota unnecessarily.

**In Czech**: Přes agy models zkontroluj dostupné modely a pro jednorázový dotaz použij /model <model> <prompt> bez přepnutí výchozího modelu.

**Why it works**: Antigravity CLI supports --model at launch and /model <model> <prompt> inside a session for single-turn routing.

**Do this**

1. Inspect allowed models with agy models.
2. Start routine sessions on a lighter model, such as Gemini Helium or Gemini Hydrogen, and escalate only for complex diagnosis.
3. Use /model <stronger-model> <prompt> for a single hard architectural question without changing the whole session.

```text
agy models
# Inside session:
/model <lighter-model-from-agy-models> "Summarize changed files in src/"
```

**What it costs you**: Lighter models may miss subtle cross-file bugs.; Model slugs depend on your Google account plan or BYOK provider.

**How to verify it worked**: Run /usage before and after routine work on a lighter and a stronger model to compare quota drain.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: Choose a model](https://antigravity.google/docs/models), tier A, accessed 2026-12-27
- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), tier A, accessed 2026-12-27
- [Antigravity pricing](https://antigravity.google/pricing), tier A, accessed 2026-12-27
