---
id: vibe-billing-headless-api-key
tool: mistral-vibe
category: measurement
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: medium
origin: new
title_cs: "Ověř, kdo platí běhy vibe -p"
---
# Check who pays for vibe -p

**What it fixes**: You pay for API usage next to a plan you assumed covered everything.

**In Czech**: Headless a CI běhy použijí exportovaný MISTRAL_API_KEY, i když interaktivní CLI jede přes přihlášený účet.

**Why it works**: After a browser sign-in the interactive CLI ignores the shell key, but vibe -p, CI and VIBE_AUTH_MECHANISM=api_key still honor it.

**Do this**

1. Run /whoami to see the signed-in user and plan.
2. Check whether MISTRAL_API_KEY is exported in the shell that runs scripts.
3. Unset it where plan usage is intended; a key stored in $VIBE_HOME/.env or the OS keyring counts too.

```text
/whoami
# in the shell:
test -n "$MISTRAL_API_KEY" && echo 'API key is exported'
```

**What it costs you**: Without the key a headless run needs a stored sign-in.

**How to verify it worked**: Compare the usage page of the API account before and after a small vibe -p run.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), tier A, accessed 2026-12-27
- [Mistral Vibe 3.2.9 CLI reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/cli/vibe-cli/skills/cli/SKILL.md), tier A, accessed 2026-12-27
