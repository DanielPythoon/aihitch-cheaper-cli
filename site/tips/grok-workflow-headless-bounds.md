---
id: grok-workflow-headless-bounds
tool: grok-cli
category: workflow
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Ohranič bezobslužné běhy grok -p"
---
# Bound headless grok -p runs

**What it fixes**: An unattended run can loop or search the web long after it stopped being useful.

**In Czech**: Omez počet tahů, vypni nepotřebné hledání na webu a čti výstup v JSON.

**Why it works**: grok -p runs one prompt. --max-turns limits agent turns, --disable-web-search removes web search, --output-format json returns one object and --no-auto-update skips update checks. XAI_API_KEY authenticates CI, billed as API use.

**Do this**

1. Set --max-turns to a number that fits the task.
2. Add --disable-web-search for local work.
3. Do not add --always-approve on an untrusted repository.

```text
grok --no-auto-update -p "List TODO comments" --max-turns 5 --disable-web-search --output-format json
```

**What it costs you**: A low turn limit can end the run before the task is done.

**How to verify it worked**: The run ends within the turn limit and returns a single JSON object.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: Headless and scripting](https://docs.grok.com/build/cli/headless-scripting), tier A, accessed 2026-12-28
- [Grok Build docs: CLI reference](https://docs.grok.com/build/cli/reference), tier A, accessed 2026-12-28
