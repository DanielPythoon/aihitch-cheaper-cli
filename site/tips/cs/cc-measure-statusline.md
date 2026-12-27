---
id: cc-measure-statusline
tool: claude-code
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 10 min
savings: unquantified
risk: low
origin: seed
title_cs: "Dej context a cache do status line"
---
# Dej context a cache do status line

**Co to řeší**: Lidé si nekontrolovaně rostoucího kontextu všimnou až po varování o limitu nebo při kontrole faktury.

**Stručně**: Lokální status line ukáže růst bez dalšího modelového turnu.

**Proč to funguje**: Claude předává lokálnímu skriptu JSON s údaji o kontextu, cache, ceně a limitech; samotný skript nespotřebuje žádné API tokeny.

**Postup**

1. Nastav /statusline.
2. Zobrazuj procento zaplnění kontextu a čtení z cache.
3. Náhlé skoky ber jako podnět podívat se do /context.

```text
/statusline
```

**Co tě to stojí**: Vlastní stavový skript běží lokálně při aktualizacích a nesmí posílat svůj JSON nedůvěryhodné službě.

**Jak ověřit, že to funguje**: Potvrď, že se lišta po tahu aktualizuje a v historii nepřibyla žádná zpráva modelu navíc.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Customize your status line](https://code.claude.com/docs/en/statusline), úroveň A, ověřeno 2026-12-27
