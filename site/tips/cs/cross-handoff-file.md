---
id: cross-handoff-file
tool: cross-tool
category: workflow
evidence: REPORTED
applies_from: "Cross-tool practice"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před změnou toolu nebo session napiš handoff"
---
# Před změnou toolu nebo session napiš handoff

**Co to řeší**: Předávky mezi nástroji často zdvojují historii chatu a přitom vynechají skutečný stav repozitáře.

**Stručně**: Malý trvalý state soubor je levnější a auditovatelnější než přehrát obří konverzaci jinému agentovi.

**Proč to funguje**: Strukturovaný soubor nese jen cíl, rozhodnutí, změněné soubory, testy a další kroky.

**Postup**

1. Piš fakta, ne přepis konverzace.
2. Uveď jeden příkaz, který ověří stav, aby ho mohlo zkontrolovat kterékoli ze tří CLI.
3. Uveď odkazy na soubory a padající příkazy.
4. Přijímající agent ať před akcí ověří stav gitu a worktree.

```text
# HANDOFF.md, readable by Claude Code, Codex and Vibe
Objective and acceptance criteria
State and decisions
Files touched
Verify with: <command>
Open risks
Next step
```

**Co tě to stojí**: Špatná předávka může vynechat nevyslovená omezení.

**Jak ověřit, že to funguje**: Spusť čistou session z předávky a potvrď, že dokáže správně popsat úlohu i stav repozitáře.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Codex AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md), úroveň A, ověřeno 2026-12-27
- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
