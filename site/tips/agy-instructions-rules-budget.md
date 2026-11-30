---
id: agy-instructions-rules-budget
tool: agy-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.16–1.5.18"
verified: 2026-11-29
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Hlídej limit 24 000 bajtů na pravidla a postupy přesuň do skills"
---
# Respect the 24,000-byte rule cap and move procedures to skills

**What it fixes**: Giant AGENTS.md or GEMINI.md files get truncated or demoted to path pointers while still eating startup budget.

**In Czech**: Trvalá pravidla sdílejí rozpočet 20 000 tokenů (24 000 bajtů na soubor); postupy přesuň do .agents/skills/, které se načítají až při použití.

**Why it works**: Skills in .agents/skills/<name>/SKILL.md (and shared ~/.agents/skills/ since 1.5.16) inject only name and description until activated.

**Do this**

1. Keep AGENTS.md / GEMINI.md factual and well under 24,000 bytes.
2. Move multi-step workflows into .agents/skills/<name>/SKILL.md with references/.
3. Store cross-agent skills once in ~/.agents/skills/ instead of duplicating across tools.

```text
wc -c AGENTS.md GEMINI.md 2>/dev/null
ls -la .agents/skills/ ~/.agents/skills/
```

**What it costs you**: An unclear skill description prevents automatic activation unless invoked with /<skill-name>.

**How to verify it worked**: Open /context and verify full runbooks are not loaded until the matching skill is triggered.

**Savings evidence**: unquantified; Mechanism verified; magnitude depends on task and repository.

**Quality gate**: not_applicable

**Sources**

- [Antigravity docs: Rules](https://antigravity.google/docs/rules), tier A, accessed 2026-11-29
- [Antigravity docs: Agent skills](https://antigravity.google/docs/skills), tier A, accessed 2026-11-29
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), tier A, accessed 2026-11-29
