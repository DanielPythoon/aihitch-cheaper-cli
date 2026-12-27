---
id: cc-delegation-cap-fanout
tool: claude-code
category: delegation
evidence: VERIFIED
applies_from: "Claude Code 2.1.358 (variable needs 2.1.217+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Omez agent fan-out"
---
# Omez agent fan-out

**Co to řeší**: Spustit agenta na každý nápad působí rychle, ale útrata se přitom tiše násobí.

**Stručně**: Paralelní agenti kupují rychlost za duplicitní context a tool práci; batch drž malý a ohraničený.

**Proč to funguje**: Každý agent má nezávislý kontext; oficiální dokumentace odhaduje týmy agentů zhruba na sedminásobek běžné session, když členové týmu běží v plan mode. CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS omezuje, kolik subagentů běží současně: výchozí hodnota je 64, nebo 32 při 4 GB paměti a méně (před 2.1.349 mohla být jen 20).

**Postup**

1. Pro běžnou práci nastav CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=3.
2. Na každou nezávislou oblast dokazování použij jednoho workera.
3. Jakmile je pokrytí dostatečné, workery zastav.
4. Kde záleží na cache nebo sdílených zjištěních, dej přednost delegování po jednom.

```text
export CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=3
# and in the prompt:
Delegate at most three independent read-only questions; do not duplicate repository scans.
```

**Co tě to stojí**: Menší dávka může prodloužit skutečný čas čekání.

**Jak ověřit, že to funguje**: Zaznamenej souhrnné tokeny nadřazené session a všech workerů, skutečný čas a kvalitu odpovědi.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Neomezené týmy agentů optimalizují uplynulý čas a přitom zatemňují celkovou útratu.

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents), úroveň A, ověřeno 2026-12-27
- [Claude Code environment variables](https://code.claude.com/docs/en/env-vars), úroveň A, ověřeno 2026-12-27
