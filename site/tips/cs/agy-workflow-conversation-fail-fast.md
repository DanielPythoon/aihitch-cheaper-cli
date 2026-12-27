---
id: agy-workflow-conversation-fail-fast
tool: agy-cli
category: workflow
evidence: VERIFIED
applies_from: "Antigravity CLI 1.5.20"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Při navázání konverzace ve skriptu kontroluj exit kód"
---
# Při navázání konverzace ve skriptu kontroluj exit kód

**Co to řeší**: Úloha v cronu, která si myslí, že navazuje na konverzaci, může začít od nuly a postavit celý kontext znovu.

**Stručně**: Od 1.5.20 neznámé ID v --conversation skončí nenulovým kódem. Dřív skript tiše platil za novou konverzaci.

**Proč to funguje**: Headless běhy (-p a --input-format stream-json) s neznámým ID v --conversation teď okamžitě skončí chybou conversation "<id>" not found ještě před vytvořením session. Starší verze založily novou konverzaci s návratovým kódem 0.

**Postup**

1. Aktualizuj na 1.5.20 nebo novější.
2. Při nenulovém návratovém kódu úlohu ukonči jako neúspěšnou, místo abys ji naslepo opakoval.
3. ID konverzace ukládej k úloze.

```text
agy --conversation "$CONV_ID" -p "Continue the nightly report" || { echo "resume failed" >&2; exit 1; }
```

**Co tě to stojí**: Na ceně žádné; skripty musí zvládnout novou cestu selhání.

**Jak ověřit, že to funguje**: Spusť příkaz s vymyšleným ID a potvrď nenulový návratový kód a zprávu not found.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Headless mode](https://antigravity.google/docs/cli/headless), úroveň A, ověřeno 2026-12-27
