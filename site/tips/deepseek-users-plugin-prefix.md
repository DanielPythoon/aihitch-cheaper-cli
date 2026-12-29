---
id: deepseek-users-plugin-prefix
tool: deepseek
category: cache-economics
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Než obviníš poskytovatele, zkontroluj vlastní pluginy a hooky"
---
# Check your own plugins and hooks before blaming the provider

**What it fixes**: Anything that injects a changing value near the start of the prompt turns cached input into full-price input.

**In Czech**: Od uživatelů: plugin, který psal velikost session do system promptu, srazil čtení z cache na 14,6 %.

**Why it works**: In an OpenCode issue the author blamed the provider, then found a local plugin that added the session size to a system reminder on every turn. Cache read was 14.6% with it and 97.7% with constant text.

**Do this**

1. Disable plugins and hooks that add text to the system prompt.
2. Repeat the same work and compare cache reads.
3. Put dates, counters and build ids at the end of the user message.

```text
opencode
# compare cache read tokens with and without the plugin
```

**What it costs you**: You lose the reminders the plugin added.

**How to verify it worked**: Cache read tokens stay high across consecutive turns.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [opencode issue 58175: plugin changed the system prompt](https://github.com/anomalyco/opencode/issues/58175), tier B, accessed 2026-12-28
