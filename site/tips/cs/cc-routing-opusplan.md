---
id: cc-routing-opusplan
tool: claude-code
category: model-routing
evidence: VERIFIED
applies_from: "Claude Code 2.1.354+ (resolves to Opus 5.6 and Sonnet 5.6 on the Anthropic API)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Plánuj na Opusu, prováděj na Sonnetu přes opusplan"
---
# Plánuj na Opusu, prováděj na Sonnetu přes opusplan

**Co to řeší**: Když celou úlohu pustíš na Opusu, platíš prémiovou sazbu i za rutinní úpravy; když celou na Sonnetu, může oslabit návrh.

**Stručně**: Alias opusplan použije Opus v plan mode a Sonnet pro provedení. Drahý model dělá jen část náročnou na uvažování.

**Proč to funguje**: opusplan znamená Opus během plan mode a Sonnet během provádění. Každé přepnutí plan mode je proto změna modelu a začíná novou cache. Od 2.1.326 používá automatická kompakce v plan mode model, který zrovna odpovídá, takže u opusplan může běžet na Opusu a stát víc.

**Postup**

1. Začni příkazem claude --model opusplan.
2. Jednou naplánuj, schval a nech Sonnet provést.
3. Nepřepínej plan mode tam a zpět; každé přepnutí staví cache znovu.

```text
claude --model opusplan
```

**Co tě to stojí**: Časté přepínání plan mode stojí víc, než ušetří. Těžké implementační kroky mohou Opus pořád potřebovat; přejdi na něj záměrně.

**Jak ověřit, že to funguje**: V /usage zkontroluj tokeny po modelech: Opus by se měl objevit jen u plánovacích tahů.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Configure models](https://code.claude.com/docs/en/model-config), úroveň A, ověřeno 2026-12-27
- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Claude Code CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
