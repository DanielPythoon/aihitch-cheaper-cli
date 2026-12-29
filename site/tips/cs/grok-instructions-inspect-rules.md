---
id: grok-instructions-inspect-rules
tool: grok-cli
category: instruction-layer
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Přes grok inspect zkontroluj, které soubory s pravidly Grok načítá"
---
# Přes grok inspect zkontroluj, které soubory s pravidly Grok načítá

**Co to řeší**: Repozitář pro více agentů může Grok v každé session krmit překrývajícími se nebo velmi dlouhými instrukcemi.

**Stručně**: Grok načítá AGENTS.md, CLAUDE.md i složky s pravidly celé a bez limitu velikosti.

**Proč to funguje**: V každé složce od kořene repozitáře po pracovní složku čte Grok varianty AGENTS.md a CLAUDE.md a soubory .grok/rules/*.md a kvůli kompatibilitě i .claude/rules a .cursor/rules. Soubory se načítají celé. grok inspect je vypíše s přibližným počtem tokenů.

**Postup**

1. V kořeni projektu spusť grok inspect.
2. Odstraň text zdvojený mezi AGENTS.md a CLAUDE.md.
3. Detaily přesuň do vnořených AGENTS.md nebo do dokumentů, které agent čte až podle potřeby.

```text
grok inspect
```

**Co tě to stojí**: Zkrácení sdílených pravidel se projeví i u ostatních agentů, kteří stejné soubory čtou.

**Jak ověřit, že to funguje**: Po úklidu vypsané počty tokenů klesnou a příkazy pro build a testy agent dál dodržuje.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: Project rules](https://docs.grok.com/build/features/project-rules), úroveň A, ověřeno 2026-12-28
- [Grok Build docs: CLI reference](https://docs.grok.com/build/cli/reference), úroveň A, ověřeno 2026-12-28
