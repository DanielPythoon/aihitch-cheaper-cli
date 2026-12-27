---
id: cc-cache-no-midsession-switch
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.358"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Model, effort a fast mode vol na začátku session"
---
# Model, effort a fast mode vol na začátku session

**Co to řeší**: Pozdní přepnutí /model nebo /fast v dlouhé session tiše zaplatí celou historii znovu za plnou vstupní cenu.

**Stručně**: Každý model i rychlost mají vlastní cache. Přepnutí uprostřed práce znovu načte celou konverzaci bez cache.

**Proč to funguje**: Klíče cache promptů zahrnují model a rychlost; /model, /fast a u většiny modelů i změna effortu způsobí, že další požadavek cache mine. S API klíčem nebo předplatným změna effortu cache zachová u Fable 5.1+, Opus 5.5+, Sonnet 5.5+ a Haiku 5.5. Také vypuštění starých obrázků z dlouhé konverzace znamená zpracovat historii od toho místa znovu.

**Postup**

1. Model a fast mode zvol před prvním skutečným promptem.
2. Když úloha potřebuje jiný model, napiš předávku a spusť s ním novou session, místo abys přepínal pozdě.
3. Fast mode zapínej na začátku session, nikdy v polovině.
4. Snímky obrazovky a PDF přikládej v dlouhých sessions střídmě.

```text
claude --model sonnet --effort medium
# need Opus for a hard step? handoff + new session:
claude --model opus
```

**Co tě to stojí**: Zůstat na slabším modelu kvůli ochraně cache je falešná úspora, když úloha potřebuje silnější; přepni záměrně, brzy, nebo přes novou session.

**Jak ověřit, že to funguje**: V /usage nebo v JSON telemetrii porovnej cache_read_input_tokens v tahu po přepnutí /model s tahem před ním.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Configure models](https://code.claude.com/docs/en/model-config), úroveň A, ověřeno 2026-12-27
- [Speed up responses with fast mode](https://code.claude.com/docs/en/fast-mode), úroveň A, ověřeno 2026-12-27
