---
id: codex-instructions-byte-cap
tool: codex-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Ber byte cap pro AGENTS.md jako rozpočet"
---
# Treat the AGENTS.md byte cap as a budget

**What it fixes**: A deep tree of overlapping AGENTS.md files can silently crowd out or override useful root guidance.

**In Czech**: Codex skládá vrstvené instrukce do project_doc_max_bytes; hlídej velikost i precedenci.

**Why it works**: Instructions are concatenated root-to-current-directory with nearer files taking precedence and a documented default 32 KiB cap.

**Do this**

1. Measure combined bytes along common working paths.
2. Move domain rules near their directories.
3. Change project_doc_max_bytes only after trimming duplication.

```text
find .. -name AGENTS.md -print -exec wc -c {} \;
```

**What it costs you**: Raising the cap increases always-on context.

**How to verify it worked**: Launch from two subdirectories and confirm the effective instructions and total bytes are expected.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Codex AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md), tier A, accessed 2026-08-21
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), tier A, accessed 2026-08-21
