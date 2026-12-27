---
id: cc-routing-subagent-env
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: ">=2.1.251; FORCE needs 2.1.257+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: seed
title_cs: "Nastav strop modelu pro subagenty"
---
# Nastav strop modelu pro subagenty

**Co to řeší**: Upravovat každý soubor agenta je zdlouhavé, když jedna session potřebuje jednotně levné delegování.

**Stručně**: CLAUDE_CODE_SUBAGENT_MODEL dá delegované práci jeden dočasný default.

**Proč to funguje**: CLAUDE_CODE_SUBAGENT_MODEL je jen výchozí hodnota: model zadaný pro konkrétní volání a pole model v definici agenta mají přednost a vestavění agenti Explore a Plan ji ignorují. Přidání CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1 (v2.1.257+) přebije všechno uvedené.

**Postup**

1. Exportuj proměnnou jen pro zamýšlený shell nebo příkaz.
2. Na rutinní práci jen pro čtení použij haiku.
3. CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1 přidej jen tehdy, když strop musí platit pro každé delegované volání.
4. Před složitým delegovaným návrhem nebo laděním obě proměnné zruš.

```text
CLAUDE_CODE_SUBAGENT_MODEL=haiku claude
# hard ceiling, ignores per-call and frontmatter model:
CLAUDE_CODE_SUBAGENT_MODEL=haiku CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1 claude
```

**Co tě to stojí**: Týká se všech dotčených subagentů v daném procesu. Varianta FORCE tiše přebije silnější model zvolený ve frontmatteru agenta, a to i u těžké delegované práce.

**Jak ověřit, že to funguje**: Nech subagenta odpovědět na pevně daný vyhledávací dotaz a zkontroluj záznam spotřeby po modelech.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), úroveň A, ověřeno 2026-12-27
