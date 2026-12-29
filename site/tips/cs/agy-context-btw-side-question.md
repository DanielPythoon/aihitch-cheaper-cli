---
id: agy-context-btw-side-question
tool: agy-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Antigravity CLI 1.6.4"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Vedlejší otázky polož přes /btw, zatímco agent pracuje"
---
# Vedlejší otázky polož přes /btw, zatímco agent pracuje

**Co to řeší**: Vedlejší otázka poslaná jako běžná zpráva se stane součástí hlavního vlákna a nese se do každého dalšího tahu.

**Stručně**: /btw odpoví na vedlejší otázku na pozadí a nepřeruší hlavní konverzaci.

**Proč to funguje**: /btw <dotaz> se ptá na pozadí a nepřeruší hlavní konverzaci; /copy btw zkopíruje poslední odpověď. Kvótu vedlejší dotaz čerpá také.

**Postup**

1. /btw použij na rychlé vyjasnění, které úkol nepotřebuje.
2. Když chceš odpověď zachovat, zkopíruj ji přes /copy btw.
3. Skutečnou změnu směru pošli jako běžnou zprávu.

```text
/btw What does the --print-timeout flag do?
```

**Co tě to stojí**: Hlavní agent se z vedlejší odpovědi nic nedozví.

**Jak ověřit, že to funguje**: Spusť /context před a po: hlavní konverzace by o vedlejší výměnu narůst neměla.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Antigravity docs: CLI commands](https://antigravity.google/docs/cli/reference), úroveň A, ověřeno 2026-12-28
- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-28
