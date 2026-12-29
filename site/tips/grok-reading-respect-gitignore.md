---
id: grok-reading-respect-gitignore
tool: grok-cli
category: reading-strategy
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav, aby hledání v Groku přeskakovalo soubory z .gitignore"
---
# Make Grok search skip gitignored files

**What it fixes**: Searches that hit node_modules, build folders or logs return long results that stay in context.

**In Czech**: respect_gitignore je ve výchozím stavu vypnuté, takže hledání a čtení vidí i výstupy buildu.

**Why it works**: respect_gitignore under [tools] defaults to false. When true, search and read tools skip gitignored files. GROK_RESPECT_GITIGNORE overrides it per process.

**Do this**

1. Add the key to ~/.grok/config.toml.
2. Check that .gitignore covers build output, dependencies and logs.
3. Override with GROK_RESPECT_GITIGNORE=0 when you need an ignored file.

```text
# ~/.grok/config.toml
[tools]
respect_gitignore = true
```

**What it costs you**: Grok cannot see ignored files such as local overrides until you turn it off.

**How to verify it worked**: Ask Grok to search for a string that exists only in a build folder: it should not be found.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
