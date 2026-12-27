---
id: cc-output-concise
tool: claude-code
category: output-discipline
evidence: VERIFIED
applies_from: ">=2.1.237 for built-in Concise style; /output-style command needs 2.1.269+"
verified: 2026-12-27
effort: 5 min
savings: benchmarked
risk: low
origin: seed
title_cs: "Žádej stručný výstup, ale měř celou smyčku"
---
# Žádej stručný výstup, ale měř celou smyčku

**Co to řeší**: Omezení výstupu se často vydávají za automatickou úsporu, aniž by kdo změřil chování agenta.

**Stručně**: Krátká finální odpověď pomůže jen tehdy, když nevyvolá další hledání nebo retry.

**Proč to funguje**: Styl Concise a výslovné požadavky na podobu odpovědi ovlivňují výstup, ale rozptyl v agentní smyčce může převážit.

**Postup**

1. Určete pole, která musí odpověď obsahovat.
2. Ve vhodných sessions použij výstupní styl Concise.
3. Měř celkový výstup, tahy s nástroji, cenu a správnost.

```text
/output-style Concise
```

**Co tě to stojí**: Úsečné odpovědi mohou vynechat zdůvodnění potřebné pro kontrolu.

**Jak ověřit, že to funguje**: Zopakuj jednu pevně danou úlohu třikrát s omezením a bez něj; porovnej celou session, ne délku závěrečného textu.

**Doklad úspory**: změřená benchmarkem; Tři běhy Sonnetu na variantu; všechny správně. Medián v dolarech klesl o 34,3 %, ale výstupní tokeny i počet tahů vzrostly, takže se hypotéza nepotvrdila jednoznačně.

**Kontrola kvality**: úplná

**Zachycený antivzor**: Počítání jen viditelné závěrečné odpovědi skrylo vyšší medián výstupu a více tahů u omezené varianty.

**Zdroje**

- [Adapt Claude Code to uses beyond software engineering](https://code.claude.com/docs/en/output-styles), úroveň A, ověřeno 2026-12-27
