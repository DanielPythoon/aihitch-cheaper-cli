---
id: opencode-cache-warming-cost
tool: opencode
category: cache-economics
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Zahřívání cache ber jako placený požadavek"
---
# Zahřívání cache ber jako placený požadavek

**Co to řeší**: Naslepo zapnuté udržování cache účtuje, i když jsi pryč.

**Stručně**: Zahřívání posílá skutečné požadavky před vypršením cache; delší TTL zdražuje zápis.

**Proč to funguje**: Zahřívací požadavky spotřebují tokeny a počítají se do limitů. U Anthropic stojí hodinový zápis do cache dvojnásobek vstupní ceny a pětiminutový 1,25násobek (stav k 28. 12. 2026).

**Postup**

1. Zahřívání nech vypnuté, pokud se v jeho okně nevracíš.
2. Místo toho zvaž delší TTL.

```text
{
  "warming": false
}
```

**Co tě to stojí**: Po pauze první požadavek znovu zaplatí celý prefix.

**Jak ověřit, že to funguje**: Sleduj tokeny cache v opencode stats --cost.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode cache warming](https://opencode.ai/docs/warming), úroveň A, ověřeno 2026-12-28
- [OpenCode models](https://opencode.ai/docs/models), úroveň A, ověřeno 2026-12-28
