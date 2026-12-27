---
id: codex-measure-status
tool: codex-cli
category: measurement
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0 (spending view needs 0.178.0+)"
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

**Proč to funguje**: Codex ukazuje zbývající limity v /status; při použití API klíče se naopak účtuje podle ceny tokenů. V tarifech Plus, Pro a Business mohou ChatGPT a Codex čerpat jeden společný příděl (textové chaty na Instant se nepočítají). Plus a standardní Business mají pětihodinové i týdenní okno, Pro a prémiový Business jen týdenní. Od 0.178.0 ukazuje /status u podporovaných poskytovatelů a bran i měsíční útratu a varuje při 70 % a 85 % limitu útraty.

**Postup**

1. Zaznamenej, jestli session používá kredity ChatGPT, nebo API klíč.
2. Zachyť /status před blokem benchmarků a po něm.
3. Během měření nepouštěj na stejném účtu jinou práci v ChatGPT, může čerpat stejný příděl.
4. Nepřepočítávej tokeny z předplatného na smyšlenou fakturovanou cenu.

```text
/status
```

**Co tě to stojí**: Zobrazení stavu ukazuje kapacitu, ne to, který prompt nebo nástroj spotřebu způsobil.

**Jak ověřit, že to funguje**: Potvrď, že zobrazené okno limitu a způsob účtování odpovídají skutečně používanému účtu.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
- [Understanding ChatGPT and Codex usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits), úroveň A, ověřeno 2026-12-27
- [Codex CLI 0.178.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.178.0), úroveň A, ověřeno 2026-12-27
