---
id: codex-reading-skeleton
tool: codex-cli
category: reading-strategy
evidence: REPORTED
applies_from: "Codex CLI 0.149.0"
verified: 2026-08-21
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Před full readem zmapuj symboly"
---
# Před full readem zmapuj symboly

**Co to řeší**: Široké čtení zvětšuje vstup z cache i mimo ni, i když je většina souborů nepodstatná.

**Stručně**: Nech Codex nejdřív najít soubory, signatury, importy a reference, teprve potom celé implementace.

**Proč to funguje**: Postupné hledání zúží množinu dokladů dřív, než se do smyčky dostane celý obsah.

**Postup**

1. Zmapuj pravděpodobné symboly.
2. Otevři jen soubory s definicí a s voláním.
3. Rozšiřuj, když testy nebo dynamické chování ukážou chybějící kontext.

```text
First map candidate paths, symbols, imports, and callers. Open full bodies only for justified candidates.
```

**Co tě to stojí**: Samotný postupný prompt může přidat tahy. Dynamický kód může mapy symbolů porazit.

**Jak ověřit, že to funguje**: Porovnej správné dokončení, vstup, vstup z cache a počet volání nástrojů s promptem, který čte naširoko.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), úroveň A, ověřeno 2026-08-21
- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), úroveň B, ověřeno 2026-08-21
