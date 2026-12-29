---
id: grok-users-api-key-billing
tool: grok-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Zkontroluj, jestli ti session v Groku neúčtuje XAI_API_KEY"
---
# Check whether XAI_API_KEY is billing your Grok session

**What it fixes**: A key left over from a script can make interactive work cost money you expected to be covered.

**In Czech**: Od uživatelů: exportovaný klíč může přesunout práci z předplatného na sazby API.

**Why it works**: A developer guide says authenticating with XAI_API_KEY bills API token rates and never uses the subscription pool. Another source says a signed-in session takes priority. Verify which applies to your version.

**Do this**

1. Check whether the variable is set without printing its value.
2. Unset it before interactive work.
3. Run /usage and compare with the billing page.

```text
[ -n "$XAI_API_KEY" ] && echo "XAI_API_KEY is set"
unset XAI_API_KEY
```

**What it costs you**: Scripts that need the key must set it themselves.

**How to verify it worked**: After a short session, the usage shows up where you expect it: subscription pool or API billing.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [Flavio Copes: Grok Build guide](https://flaviocopes.com/grok-build/), tier B, accessed 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
