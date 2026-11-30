---
id: cross-router-caution
tool: cross-tool
category: model-routing
evidence: REPORTED
applies_from: "Router repository state accessed 2026-08-21"
verified: 2026-08-21
effort: 120 min
savings: unquantified
risk: high
origin: new
title_cs: "Ber third-party router jako bezpečnostní projekt"
---
# Treat third-party routers as a security project

**What it fixes**: Cost articles present a provider swap as a harmless config tweak.

**In Czech**: Router může snížit cenu providera, ale dostává prompty, kód, credentials i tool traffic.

**Why it works**: Routers proxy API-compatible traffic and add another trust, compatibility, and policy boundary.

**Do this**

1. Check vendor and employer terms for the exact data path.
2. Review source, deployment, logging, and credential storage.
3. Use only with non-sensitive repositories until compatibility is proven.

```text
# No universal copy-paste recommendation: perform a security and policy review first.
```

**What it costs you**: Potential provider savings come with privacy, ToS, reliability, and model-behavior risks.

**How to verify it worked**: Confirm data residency, retention, credential scope, model identity, tool-call compatibility, and an audited rollback path.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Contradictions resolved**

- T
- h
- e
-  
- p
- r
- o
- j
- e
- c
- t
-  
- d
- o
- c
- u
- m
- e
- n
- t
- s
-  
- r
- o
- u
- t
- i
- n
- g
-  
- a
- n
- d
-  
- c
- o
- s
- t
-  
- f
- e
- a
- t
- u
- r
- e
- s
- ;
-  
- i
- t
-  
- d
- o
- e
- s
-  
- n
- o
- t
-  
- p
- r
- o
- v
- e
-  
- t
- h
- a
- t
-  
- e
- v
- e
- r
- y
-  
- p
- r
- o
- v
- i
- d
- e
- r
- /
- a
- c
- c
- o
- u
- n
- t
-  
- c
- o
- m
- b
- i
- n
- a
- t
- i
- o
- n
-  
- i
- s
-  
- p
- o
- l
- i
- c
- y
- -
- c
- o
- m
- p
- l
- i
- a
- n
- t
-  
- o
- r
-  
- c
- h
- e
- a
- p
- e
- r
-  
- p
- e
- r
-  
- c
- o
- r
- r
- e
- c
- t
-  
- r
- e
- s
- u
- l
- t
- .

**Sources**

- [claude-code-router](https://github.com/musistudio/claude-code-router), tier B, accessed 2026-08-21
