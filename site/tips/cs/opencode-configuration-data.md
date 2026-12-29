---
id: opencode-configuration-data
tool: opencode
category: configuration
evidence: VERIFIED
applies_from: "OpenCode 2.7.0"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Skryj bezplatné modely, které si můžou nechat data"
---
# Skryj bezplatné modely, které si můžou nechat data

**Co to řeší**: Bezplatný model zvolený z pohodlí může soukromý kód použít ke zlepšování.

**Stručně**: Některé bezplatné modely v Console jsou výjimkou ze zásady neuchovávání dat.

**Proč to funguje**: Stránka modelů v Console výjimky vypisuje. Proměnná prostředí bezplatné modely OpenCode skryje.

**Postup**

1. Než použiješ bezplatný model, přečti si výjimky.
2. Na strojích s kódem klientů proměnnou nastav.

```text
opencode service set env OPENCODE_DISABLE_FREE_MODELS 1
opencode service restart
```

**Co tě to stojí**: Přijdeš o bezplatné použití.

**Jak ověřit, že to funguje**: Seznam modelů už bezplatné nenabízí.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [OpenCode Console models](https://opencode.ai/docs/console/models), úroveň A, ověřeno 2026-12-28
- [OpenCode models](https://opencode.ai/docs/models), úroveň A, ověřeno 2026-12-28
