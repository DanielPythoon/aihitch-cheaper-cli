---
id: cross-measure-correct-solve
tool: cross-tool
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238 and Codex CLI 0.149.0"
verified: 2026-12-27
effort: 30 min
savings: unquantified
risk: low
origin: new
title_cs: "Optimalizuj cenu za správně vyřešený úkol"
---
# Optimalizuj cenu za správně vyřešený úkol

**Co to řeší**: Snímky obrazovky s počty tokenů odměňují krátké běhy, i když neprojdou akceptačními testy.

**Stručně**: Počítej retry, review i chybné odpovědi; levnější turn nemusí znamenat levnější výsledek.

**Proč to funguje**: Pevná kritéria hodnocení dělají z kvality součást jmenovatele a brání falešným úsporám.

**Postup**

1. Zmraz úlohu, testovací projekt, verzi a konfiguraci.
2. Výchozí i změněnou variantu spusť aspoň třikrát.
3. Zveřejni medián, rozpětí, údaje o cache a správnost.

```text
Report: accepted runs / total runs; median and min-max input, cached input, output, reasoning, cost or plan credits.
```

**Co tě to stojí**: Pořádný benchmark stojí čas a placenou nebo omezenou kapacitu. Pevný testovací projekt nemusí platit pro produkční repozitáře.

**Jak ověřit, že to funguje**: Nech druhého hodnotitele použít stejná akceptační kritéria, aniž by věděl, o kterou variantu jde.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), úroveň B, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), úroveň A, ověřeno 2026-12-27
