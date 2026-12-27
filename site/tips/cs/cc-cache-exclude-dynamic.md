---
id: cc-cache-exclude-dynamic
tool: claude-code
category: cache-economics
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Odstraň strojově specifické sekce ze sdíleného prefixu"
---
# Odstraň strojově specifické sekce ze sdíleného prefixu

**Co to řeší**: Cesty specifické pro stroj uvnitř systémového promptu zneplatňují cache promptů mezi kolegy a CI runnery.

**Stručně**: --exclude-dynamic-system-prompt-sections přesune cwd, prostředí, cesty paměti a git status do první zprávy uživatele.

**Proč to funguje**: Když je statický systémový prompt na všech strojích stejný, lépe se sdílí cache promptů mezi uživateli a v CI.

**Postup**

1. Ve sdílených CI nebo týmových šablonách zapni --exclude-dynamic-system-prompt-sections.
2. Při použití tohoto přepínače ponech výchozí strukturu systémového promptu.
3. Nekombinuj ho s vlastními přepisy přes --system-prompt, které přesun vypnou.

```text
claude -p --exclude-dynamic-system-prompt-sections --output-format json 'Run review rubric'
```

**Co tě to stojí**: Když předáš celý vlastní --system-prompt, přepínač se ignoruje.

**Jak ověřit, že to funguje**: Porovnej cache_read_input_tokens mezi dvěma různými pracovními adresáři nebo CI runnery.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Prompt caching in Claude Code](https://code.claude.com/docs/en/prompt-caching), úroveň A, ověřeno 2026-12-27
- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), úroveň A, ověřeno 2026-12-27
