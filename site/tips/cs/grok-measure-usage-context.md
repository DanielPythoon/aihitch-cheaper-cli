---
id: grok-measure-usage-context
tool: grok-cli
category: measurement
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Před dlouhým během v Groku zkontroluj /usage a /context"
---
# Před dlouhým během v Groku zkontroluj /usage a /context

**Co to řeší**: Spotřeba jde ze společného týdenního fondu, takže nehlídaná session může sníst kapacitu určenou na jinou práci.

**Stručně**: /usage ukáže čerpání kreditu a /context zaplnění okna.

**Proč to funguje**: /usage ukazuje čerpání kreditu a účtování, /context zaplnění kontextu a /session-info údaje o session. Stránka o modelech a cenách popisuje jeden týdenní fond společný pro produkty Grok.

**Postup**

1. Spusť /usage před typickým úkolem a po něm.
2. Po čtení velkých souborů spusť /context.
3. Když je okno plné starého výstupu, začni novou session nebo zkompaktuj.

```text
/usage
/context
/session-info
```

**Co tě to stojí**: Kontrola chvíli trvá a čísla nejsou účet za jeden úkol.

**Jak ověřit, že to funguje**: Údaj o spotřebě se po úkolu pohne a /context po /compact nebo /new klesne.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: Modes and commands](https://docs.grok.com/build/modes-and-commands), úroveň A, ověřeno 2026-12-28
