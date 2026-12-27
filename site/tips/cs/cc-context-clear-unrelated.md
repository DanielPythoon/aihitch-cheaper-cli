---
id: cc-context-clear-unrelated
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Před nesouvisejícím úkolem session vyčisti"
---
# Před nesouvisejícím úkolem session vyčisti

**Co to řeší**: Každý další tah může dál číst kontext, který aktuálnímu cíli už nepomáhá.

**Stručně**: Krátký re-brief je levnější než donekonečna přenášet nesouvisející historii.

**Proč to funguje**: Nová session odstraní nesouvisející historii, zatímco zkompaktovaná session s sebou dál nese vygenerované shrnutí.

**Postup**

1. Ulož rozhodnutí a zbývající práci do krátkého souboru s předávkou.
2. Mezi nesouvisejícími cíli spusť /clear.
3. Vlož jen předávku a přesná akceptační kritéria.

```text
/clear
```

**Co tě to stojí**: Nezapsaná rozhodnutí se ztratí. První požadavek v nové session zapisuje do cache od nuly.

**Jak ověřit, že to funguje**: Porovnej procento zaplnění kontextu před a po a potvrď, že nová session má pořád všechny potřebné údaje.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
- [Interactive mode commands](https://code.claude.com/docs/en/commands), úroveň A, ověřeno 2026-12-27
