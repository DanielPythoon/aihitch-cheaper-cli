---
id: grok-users-third-party-oauth
tool: grok-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Zkontroluj, na jaký endpoint chodí cizí nástroje s tvým xAI účtem"
---
# Check which endpoint third-party tools use with your xAI login

**What it fixes**: Another harness signed in with your account can hit free tier or rate limits although your subscription has room.

**In Czech**: Od uživatelů: api.x.ai a proxy pro CLI mohou čerpat z různých limitů.

**Why it works**: A hermes-agent pull request reported that api.x.ai hit free tier or rate limits while cli-chat-proxy.grok.com used the subscription. The cause was disputed: one participant attributed it to a requests per minute limit.

**Do this**

1. Check the tool's release notes for the xAI endpoint it uses.
2. Update the tool.
3. Watch /usage after a test run.

```text
/usage
```

**What it costs you**: Third-party sign-in adds another program that holds your token.

**How to verify it worked**: Usage from the other tool appears in the pool you expect.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [hermes-agent PR 90148: xAI OAuth endpoints](https://github.com/NousResearch/hermes-agent/pull/90148), tier B, accessed 2026-12-28
