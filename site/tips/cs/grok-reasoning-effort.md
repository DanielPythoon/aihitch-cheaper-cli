---
id: grok-reasoning-effort
tool: grok-cli
category: reasoning-budget
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nastav v Groku reasoning effort podle úkolu"
---
# Nastav v Groku reasoning effort podle úkolu

**Co to řeší**: Mechanické úpravy nepotřebují nejhlubší uvažování, ale s vysokým defaultem ho platíš.

**Stručně**: Na konkrétní úkol použij --effort nebo /effort a v config.toml měj umírněný default.

**Proč to funguje**: --effort nastaví úroveň při startu, /effort ji změní pro aktuální model a default_reasoning_effort v sekci [models] určí výchozí hodnotu, pokud ji model podporuje.

**Postup**

1. Přes grok models zjisti, co tvůj účet nabízí.
2. Mechanickou práci začni s nízkým effortem.
3. Effort zvedni jen na ladění a návrh.

```text
grok --effort low

# ~/.grok/config.toml
[models]
default_reasoning_effort = "low"
```

**Co tě to stojí**: Málo effortu u těžké chyby vede k opakovaným pokusům, které stojí víc.

**Jak ověřit, že to funguje**: Na stejném malém úkolu porovnej /usage a výsledek s nízkým a vysokým effortem.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: CLI reference](https://docs.grok.com/build/cli/reference), úroveň A, ověřeno 2026-12-28
- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), úroveň A, ověřeno 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
