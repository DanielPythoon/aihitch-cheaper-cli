---
id: grok-users-price-band-compaction
tool: grok-cli
category: context-hygiene
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Při účtování přes API kompaktuj před pásmem nad 200 tisíc"
---
# Při účtování přes API kompaktuj před pásmem nad 200 tisíc

**Co to řeší**: Dlouhá session může přejít do dražšího pásma bez jakéhokoli upozornění.

**Stručně**: Od uživatelů: jeden projekt zastropoval kontext Groku u 190 tisíc, když session narostly přes 400 tisíc.

**Proč to funguje**: Uvedená cena API pro grok-4.7 platí pro prompty pod 200 tisíc tokenů. Projekt, který Grok používá přes jiný nástroj, kvůli tomu snížil použitelný vstup na 190 000. Jeden uživatel také tuší, že okno 500 tisíc vyčerpává předplatné rychleji; to je domněnka.

**Postup**

1. V dlouhých session sleduj /context.
2. Sniž auto_compact_threshold_percent, aby kompaktování začalo pod 200 tisíci.
3. Na nový úkol začni novou session.

```text
# ~/.grok/config.toml, for a 500k window
[session]
auto_compact_threshold_percent = 35
```

**Co tě to stojí**: Dřívější kompaktování ztrácí detaily.

**Jak ověřit, že to funguje**: V dlouhé session spusť /context a ověř, že zůstává pod 200 tisíci.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [aidevops issue 34538: compaction before the price band](https://github.com/marcusquinn/aidevops/issues/34538), úroveň B, ověřeno 2026-12-28
- [Hacker News: context window and quota](https://news.ycombinator.com/item?id=49790588), úroveň B, ověřeno 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
