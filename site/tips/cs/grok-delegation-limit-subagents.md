---
id: grok-delegation-limit-subagents
tool: grok-cli
category: delegation
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "U malých úkolů v Groku vypni subagenty"
---
# U malých úkolů v Groku vypni subagenty

**Co to řeší**: U opravy jednoho souboru přidá delegace samostatné session, jejichž tokeny platíš také.

**Stručně**: Subagenti jsou ve výchozím stavu zapnutí a každý má vlastní kontext.

**Proč to funguje**: Subagenti jsou samostatné podřízené session, které vracejí shrnutí. --no-subagents je vypne pro jednu session, [subagents] enabled = false natrvalo a [subagents.models] pošle daný typ na jiný model.

**Postup**

1. U malých, jasně vymezených úprav použij --no-subagents.
2. Nech je zapnuté na široký průzkum, který by zahltil hlavní okno.
3. Typ jen pro čtení, například explore, pošli na levnější model, pokud ho účet má.

```text
grok --no-subagents

# ~/.grok/config.toml
[subagents]
enabled = false
```

**Co tě to stojí**: Velká hledání pak plní hlavní kontext.

**Jak ověřit, že to funguje**: /tasks během práce neukazuje žádné subagenty; porovnej /usage na stejném úkolu.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: Subagents](https://docs.grok.com/build/features/subagents), úroveň A, ověřeno 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
- [Grok Build docs: CLI reference](https://docs.grok.com/build/cli/reference), úroveň A, ověřeno 2026-12-28
