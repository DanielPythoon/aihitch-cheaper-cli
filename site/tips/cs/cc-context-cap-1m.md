---
id: cc-context-cap-1m
tool: claude-code
category: context-hygiene
evidence: VERIFIED
applies_from: "Claude Code 2.1.334 and later"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Kontext 1M používej jen vědomě"
---
# Kontext 1M používej jen vědomě

**Co to řeší**: Každý tah čte znovu celý kontext, takže session, která se rozroste na stovky tisíc tokenů, stojí za tah víc a často odpovídá hůř.

**Stručně**: U aktuálních 1M modelů se kontext ve výchozím stavu zhušťuje zhruba u 400K. Zhruba 967K platí, jen když si to sám zapneš příkazem /autocompact 1M.

**Proč to funguje**: Anthropic ladí okno automatické kompakce podle modelu; u současných modelů s 1M (modely Fable, Sonnet 5 a novější včetně 5.6, Haiku 5.5, Opus 4.7 a novější včetně 5.6) je výchozí automatické okno 400K, takže kompakce proběhne kolem 367K. /autocompact 1M obnoví plné okno (kompakce kolem 967K) a CLAUDE_CODE_DISABLE_1M_CONTEXT=1 omezí sessions na 200K. Opus 4.6 a Sonnet 4.6 dosáhnou na 1M jen přes variantu [1m], což závisí na tvém tarifu.

**Postup**

1. Ponech výchozí automatické okno (400K), pokud úloha opravdu nepotřebuje vidět velký kód najednou.
2. Když chceš kompakci dřív, nastav menší okno přes /autocompact 200k nebo CLAUDE_CODE_DISABLE_1M_CONTEXT=1.
3. /autocompact 1M používej jen záměrně a místo stále rostoucích sessions dej přednost /clear a souborům s předávkou.

```text
/autocompact 200k
# or for one launch:
claude --autocompact 200k
# opt in to the full 1M only on purpose:
/autocompact 1M
```

**Co tě to stojí**: Úlohy, které potřebují velmi velký kontext, se zkompaktují dřív a mohou přijít o detaily.

**Jak ověřit, že to funguje**: Spusť /autocompact a podívej se na aktuální okno; ve výchozím stavu můžeš vidět i upozornění, že se session automaticky kompaktuje kolem 400k tokenů.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Configure models](https://code.claude.com/docs/en/model-config), úroveň A, ověřeno 2026-12-27
