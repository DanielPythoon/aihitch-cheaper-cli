---
id: cc-cache-stable-prefix
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.260 and later for the effort exception"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed
title_cs: "Drž cached prefix stabilní"
---
# Drž cached prefix stabilní

**Co to řeší**: Zdánlivě drobná změna nastavení může způsobit, že další požadavek zpracuje celý prefix znovu.

**Stručně**: Uprostřed produktivní session neměň model, fast mode ani definice tools. Změna effortu cache nerozbije jen u novějších modelů.

**Proč to funguje**: Model, fast mode a definice nástrojů vstupují do klíčů cache nebo do systémového prefixu a prefixu nástrojů, takže jejich změna odpovídající prefix zneplatní. Effort má u většiny modelů vlastní cache, ale s API klíčem nebo předplatným Claude zůstává cache zachovaná u Fable 5.1 a novějších, Opus 5.5 a novějších, Sonnet 5.5 a novějších a u Haiku 5.5; na Bedrocku, v Google Cloudu nebo přes Claude apps gateway to vyžaduje 2.1.347 nebo novější. S CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS nebo v konfiguraci HIPAA nemá další požadavek žádné zásahy do cache. Když je aktivní tool search, seznam nástrojů se při připojování a odpojování MCP serverů nemění.

**Postup**

1. Model a effort zvol před prvním větším tahem.
2. Sadu MCP serverů a nástrojů drž stálou.
3. Když je nutné přepnout model nebo fast mode, udělej to na hranici fází a počítej s jedním studeným tahem. Než budeš předpokládat, že změna effortu je zdarma, zkontroluj seznam modelů výše.

```text
claude --model sonnet --effort medium
```

**Co tě to stojí**: Stabilita není důvod zůstávat u nevhodného modelu.

**Jak ověřit, že to funguje**: Sleduj cache_read_input_tokens; po přepnutí čekej, že další tah přijde o předchozí zásah a pozdější tahy cache zase zahřejí.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: U jiných než uvedených modelů může opakované přepínání effortu kvůli pár tokenům na přemýšlení zničit mnohem větší úsporu z cache.

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), úroveň A, ověřeno 2026-12-27
