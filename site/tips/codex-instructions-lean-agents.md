---
id: codex-instructions-lean-agents
tool: codex-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž AGENTS.md konkrétní, ne prázdný"
---
# Keep AGENTS.md specific, not empty

**What it fixes**: Deleting all instructions saves input but can cause repeated exploration and wrong commands.

**In Czech**: Kurátorované příkazy a omezení omezí znovuobjevování; duplikovaná próza a lint leakage tvoří bloat.

**Why it works**: Codex layers AGENTS.md from root to working directory; studies show both efficiency gains from curated files and widespread configuration smells.

**Do this**

1. Keep exact build/test commands, boundaries, and non-obvious conventions.
2. Remove generated inventories and generic advice.
3. Place narrow rules closer to their subtree.

```text
# Audit size and duplicates
wc -c AGENTS.md
rg -n 'TODO|generated|always|never' AGENTS.md
```

**What it costs you**: Over-pruning makes the agent rediscover repository facts.

**How to verify it worked**: Compare accepted-result runtime and output on representative tasks before and after editing.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Contradictions resolved**

- O
- n
- e
-  
- s
- t
- u
- d
- y
-  
- r
- e
- p
- o
- r
- t
- s
-  
- l
- o
- w
- e
- r
-  
- r
- u
- n
- t
- i
- m
- e
-  
- a
- n
- d
-  
- o
- u
- t
- p
- u
- t
-  
- w
- i
- t
- h
-  
- A
- G
- E
- N
- T
- S
- .
- m
- d
- ;
-  
- a
- n
- o
- t
- h
- e
- r
-  
- f
- i
- n
- d
- s
-  
- f
- r
- e
- q
- u
- e
- n
- t
-  
- c
- o
- n
- t
- e
- x
- t
- -
- b
- l
- o
- a
- t
-  
- s
- m
- e
- l
- l
- s
- .
-  
- B
- o
- t
- h
-  
- s
- u
- p
- p
- o
- r
- t
-  
- c
- o
- n
- c
- i
- s
- e
- ,
-  
- c
- u
- r
- a
- t
- e
- d
-  
- i
- n
- s
- t
- r
- u
- c
- t
- i
- o
- n
- s
-  
- r
- a
- t
- h
- e
- r
-  
- t
- h
- a
- n
-  
- d
- e
- l
- e
- t
- i
- o
- n
- .

**Sources**

- [Codex AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md), tier A, accessed 2026-08-21
- [Repository instructions and coding-agent efficiency](https://arxiv.org/abs/2601.20404), tier B, accessed 2026-08-21
- [Configuration smells in coding-agent repositories](https://arxiv.org/abs/2606.15828), tier B, accessed 2026-08-21
