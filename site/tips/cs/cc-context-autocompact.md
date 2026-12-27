---
id: cc-context-autocompact
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: ">=2.1.221; verified on 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Autocompact nastav záměrně"
---
# Autocompact nastav záměrně

**Co to řeší**: Nečekaná automatická shrnutí mohou v dlouhých sessions ztratit zásadní rozhodnutí nebo se spouštět opakovaně.

**Stručně**: Používej /autocompact jako viditelnou politiku, ne nouzové překvapení u limitu.

**Proč to funguje**: /autocompact nastavuje okno automatické kompakce, tedy jak plný může být kontext, než ho Claude Code zkompaktuje. Bez hodnoty ukáže aktuální okno.

**Postup**

1. Nejdřív zkontroluj /context.
2. Zvol pravidlo podle úlohy.
3. Před dlouhými autonomními běhy si veď soubor s předávkou.

```text
/autocompact
```

**Co tě to stojí**: Příliš malé okno se po každé kompakci brzy znovu zaplní a velké znamená, že každý tah nese víc kontextu.

**Jak ověřit, že to funguje**: Potvrď zobrazené nastavení a po každé automatické kompakci zkontroluj, která omezení zůstala.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Interactive mode commands](https://code.claude.com/docs/en/commands), úroveň A, ověřeno 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
