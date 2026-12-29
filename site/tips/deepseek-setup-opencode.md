---
id: deepseek-setup-opencode
tool: deepseek
category: configuration
evidence: REPORTED
applies_from: "DeepSeek API (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Připoj OpenCode k DeepSeeku přes /connect"
---
# Connect OpenCode to DeepSeek with /connect

**What it fixes**: Hand-written provider configs are easy to get wrong and can point at a retired model name.

**In Czech**: OpenCode má providera DeepSeek vestavěného, proměnné prostředí nejsou potřeba.

**Why it works**: DeepSeek documents running /connect in OpenCode, choosing deepseek and entering the key; it recommends OpenCode 1.18.30 or newer. The older name deepseek-v4-flash is still accepted and served by the current Flash model.

**Do this**

1. Update OpenCode.
2. Run opencode, type /connect and choose deepseek.
3. Pick the Flash model for routine work.

```text
opencode
# inside: /connect
```

**What it costs you**: Model names in third-party pickers can lag behind the API names.

**How to verify it worked**: The model picker shows DeepSeek and the DeepSeek usage page records the request.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [DeepSeek API docs: Integrate with OpenCode](https://api-docs.deepseek.com/quick_start/agent_integrations/opencode), tier A, accessed 2026-12-28
- [DeepSeek API docs: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing), tier A, accessed 2026-12-28
