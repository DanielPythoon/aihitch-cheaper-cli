---
id: codex-measure-status
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: seed
title_cs: "Kontroluj /status dřív, než tě překvapí limity"
---
# Kontroluj /status dřív, než tě překvapí limity

**Co to řeší**: Ceny API a limity zahrnuté v tarifu jsou dva různé ekonomické systémy.

**Stručně**: U subscription optimalizuj zbývající kapacitu, ne fiktivní cenu každého turnu.

**Proč to funguje**: Codex ukazuje zbývající limity v /status; při použití API klíče se naopak účtuje podle ceny tokenů.

**Postup**

1. Zaznamenej, jestli session používá kredity ChatGPT, nebo API klíč.
2. Zachyť /status před blokem benchmarků a po něm.
3. Nepřepočítávej tokeny z předplatného na smyšlenou fakturovanou cenu.

```text
/status
```

**Co tě to stojí**: Zobrazení stavu ukazuje kapacitu, ne to, který prompt nebo nástroj spotřebu způsobil.

**Jak ověřit, že to funguje**: Potvrď, že zobrazené okno limitu a způsob účtování odpovídají skutečně používanému účtu.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
