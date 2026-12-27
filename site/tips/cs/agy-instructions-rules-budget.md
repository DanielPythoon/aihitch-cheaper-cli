---
id: agy-instructions-rules-budget
tool: agy-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.16–1.5.18"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Hlídej limit 24 000 bajtů na pravidla a postupy přesuň do skills"
---
# Hlídej limit 24 000 bajtů na pravidla a postupy přesuň do skills

**Co to řeší**: Obří soubory AGENTS.md nebo GEMINI.md se ořežou nebo se z nich stanou jen odkazy na cestu, a přitom pořád ukrajují startovní rozpočet.

**Stručně**: Trvalá pravidla sdílejí rozpočet 20 000 tokenů (24 000 bajtů na soubor); postupy přesuň do .agents/skills/, které se načítají až při použití.

**Proč to funguje**: Skills v .agents/skills/<name>/SKILL.md (a od 1.5.16 i sdílené v ~/.agents/skills/) vkládají jen jméno a popis, dokud se neaktivují.

**Postup**

1. AGENTS.md / GEMINI.md drž faktické a s velkou rezervou pod 24 000 bajty.
2. Vícekrokové postupy přesuň do .agents/skills/<name>/SKILL.md s references/.
3. Skills společné pro více agentů ulož jednou do ~/.agents/skills/, místo abys je duplikoval mezi nástroji.

```text
wc -c AGENTS.md GEMINI.md 2>/dev/null
ls -la .agents/skills/ ~/.agents/skills/
```

**Co tě to stojí**: Nejasný popis skillu zabrání automatické aktivaci, pokud ho nevyvoláš přes /<skill-name>.

**Jak ověřit, že to funguje**: Otevři /context a ověř, že se celé runbooky nenačtou, dokud se nespustí odpovídající skill.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: Rules](https://antigravity.google/docs/rules), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Agent skills](https://antigravity.google/docs/skills), úroveň A, ověřeno 2026-12-27
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
