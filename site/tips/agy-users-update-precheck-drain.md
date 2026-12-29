---
id: agy-users-update-precheck-drain
tool: agy-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Než začneš hledat chybu v promptech, aktualizuj agy"
---
# Update agy before blaming your prompts for quota drain

**What it fixes**: Quota can fall much faster than your own requests explain.

**In Czech**: Od uživatelů: bezpečnostní kontrola na pozadí dříve odčerpávala kvótu tarifu; novější verze to změnily.

**Why it works**: Issue 1886 reported about 2.6x normal burn on 1.5.17 when the background safety pre-check hit HTTP 429 and every tool call was re-reviewed by a larger model. The issue is closed; the maintainer reports a fix in later builds, and a user still saw the problem on 22 December 2026.

**Do this**

1. Check agy --version and run agy update.
2. Compare quota drop on a fixed small task after updating.
3. If it persists, report it with log excerpts without account data.

```text
agy --version
agy update
```

**What it costs you**: An update can change behavior you relied on.

**How to verify it worked**: /usage drops by less on the same task after the update.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [antigravity-cli issue 1886: safety pre-check quota drain](https://github.com/google-antigravity/antigravity-cli/issues/1886), tier B, accessed 2026-12-28
