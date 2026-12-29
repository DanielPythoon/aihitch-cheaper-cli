---
id: opencode-configuration-data
tool: opencode
category: configuration
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Skryj bezplatné modely, které si můžou nechat data"
---
# Hide free models that may keep your data

**What it fixes**: A free model picked for convenience may use private code to improve itself.

**In Czech**: Některé bezplatné modely v Console jsou výjimkou ze zásady neuchovávání dat.

**Why it works**: The Console models page lists the exceptions. An environment variable hides free OpenCode models.

**Do this**

1. Read the exceptions before using a free model.
2. Set the variable on machines with client code.

```text
opencode service set env OPENCODE_DISABLE_FREE_MODELS 1
opencode service restart
```

**What it costs you**: No free usage.

**How to verify it worked**: The model list no longer offers free models.

**Savings evidence**: unquantified; Mechanism is documented; the token saving was not measured.

**Quality gate**: not_applicable

**Sources**

- [OpenCode Console models](https://opencode.ai/docs/console/models), tier A, accessed 2026-12-28
- [OpenCode models](https://opencode.ai/docs/models), tier A, accessed 2026-12-28
