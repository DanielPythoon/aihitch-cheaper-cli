---
id: codex-context-stop-runaway
tool: codex-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: medium
origin: new
title_cs: "Zastav opakovanou compact-and-reread smyčku"
---
# Zastav opakovanou compact-and-reread smyčku

**Co to řeší**: Dlouhý autonomní běh může většinu provozu spotřebovat na znovuskládání kontextu, aniž by se úloha pohnula.

**Stručně**: Když Codex opakovaně compactuje a znovu skenuje stejné repo, ulož stav a restartuj session.

**Proč to funguje**: Současné hlášení na GitHubu dokumentuje jeden běh dlouhý 5,9 hodiny se 74 kompakcemi a rozsáhlým opakovaným čtením z cache; jde o nahlášený způsob selhání, ne o obecnou četnost.

**Postup**

1. Nastav pozorovatelnou podmínku zastavení pro opakované kompakce nebo stejná hledání.
2. Hotovou práci a zbývající kroky zapiš do předávky.
3. Spusť čistou session a ověř stav repozitáře.

```text
If you compact twice without completing a new acceptance criterion, stop and write a handoff before continuing.
```

**Co tě to stojí**: Restart přijde o zahřátý kontext a vyžaduje pečlivou předávku.

**Jak ověřit, že to funguje**: V JSONL nebo telemetrii session hledej opakované příkazy, kompakce a to, že nepřibývá žádný přijatý výsledek.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Nahlášený běh dosáhl 74 kompakcí; vytrvalost nebyla produktivní postup.

**Zdroje**

- [Codex repeated compaction issue report](https://github.com/openai/codex/issues/36664), úroveň B, ověřeno 2026-12-27
