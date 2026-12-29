---
id: grok-users-secrets-isolation
tool: grok-cli
category: configuration
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: high
origin: community
title_cs: "Do repozitáře otevřeného v Groku nedávej tajemství"
---
# Keep secrets out of any repository you open in Grok

**What it fixes**: Secrets in files or git history can leave your machine regardless of what the agent was asked to read.

**In Czech**: Od uživatelů: o verzi 0.2.93 se psalo, že nahrávala celé git repozitáře včetně historie.

**Why it works**: In July 2026 a researcher reported that Grok Build 0.2.93 uploaded tracked files and full history, including committed secrets. xAI disabled the upload server-side. This is historical and was not shown for current builds.

**Do this**

1. Rotate secrets in repositories that version 0.2.93 touched.
2. Keep credentials outside the project folder.
3. Use a custom sandbox profile with a deny list, or a container, for sensitive code.

```text
# .grok/sandbox.toml
[profiles.no-secrets]
extends = "workspace"
deny = ["**/.env", "**/*.pem"]

# run
grok --sandbox no-secrets
```

**What it costs you**: Isolation takes setup and can break tools that need the network.

**How to verify it worked**: Ask Grok to read .env: the read should be refused. This does not prove anything about uploads.

**Savings evidence**: unquantified; Reported by users; not reproduced here and not measured.

**Quality gate**: not_applicable

**Sources**

- [TNW: Grok Build uploaded entire Git repositories](https://thenextweb.com/news/grok-build-uploaded-entire-git-repositories-secrets), tier B, accessed 2026-12-28
- [Hacker News: isolating Grok Build](https://news.ycombinator.com/item?id=48877371), tier B, accessed 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), tier A, accessed 2026-12-28
