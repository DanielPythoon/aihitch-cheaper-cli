---
id: deepseek-users-reasoning-content-400
tool: deepseek
category: workflow
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Na chybu 400 s reasoning_content aktualizuj klienta"
---
# Na chybu 400 s reasoning_content aktualizuj klienta

**Co to řeší**: Session uprostřed úkolu spadne po volání nástroje s chybou 400.

**Stručně**: Od uživatelů: starší routery a klienti zahazují text uvažování, který se u volání nástrojů musí posílat zpět.

**Proč to funguje**: DeepSeek vyžaduje, aby se při práci s nástroji posílal reasoning_content předchozích tahů zpět. Issues v claude-code-router a OpenCode popisují klienty, kteří ho zahazovali; opravy přišly v novějších verzích, někteří uživatelé měli potíže dál.

**Postup**

1. Aktualizuj klienta i seznam modelů.
2. Začni novou session.
3. Když chyba trvá, použij místo routeru dokumentované přímé napojení.

```text
opencode models --refresh
```

**Co tě to stojí**: Nová session přijde o nacachovaný začátek.

**Jak ověřit, že to funguje**: Úkol s několika voláními nástrojů doběhne bez chyby 400.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [claude-code-router issue 1378: reasoning_content errors](https://github.com/musistudio/claude-code-router/issues/1378), úroveň B, ověřeno 2026-12-28
- [opencode issue 24190: reasoning_content errors](https://github.com/anomalyco/opencode/issues/24190), úroveň B, ověřeno 2026-12-28
- [DeepSeek API docs: Thinking mode](https://api-docs.deepseek.com/guides/thinking_mode), úroveň A, ověřeno 2026-12-28
