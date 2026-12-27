---
id: cc-context-doctor
tool: claude-code
category: measurement
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Na trvalý context bloat spusť doctor"
---
# Na trvalý context bloat spusť doctor

**Co to řeší**: Ruční odhadování mine konfiguraci zděděnou z uživatelské a projektové úrovně.

**Stručně**: /doctor umí najít nevyužité položky contextu a přerostlé instrukce.

**Proč to funguje**: Diagnostický příkaz zkontroluje aktivní konfiguraci a to, co přispívá do kontextu.

**Postup**

1. Spusť /doctor z adresáře projektu.
2. Návrhy nejdřív projdi, neaplikuj je naslepo.
3. Po každé změně znovu zkontroluj /context.

```text
/doctor
```

**Co tě to stojí**: Diagnostika může navrhnout odstranění kontextu, který je pro provoz důležitý; každou navrženou změnu zkontroluj.

**Jak ověřit, že to funguje**: Potvrď, že varování zmizelo a reprezentativní úloha dál dopadá správně.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
