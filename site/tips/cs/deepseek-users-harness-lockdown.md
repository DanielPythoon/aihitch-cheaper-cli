---
id: deepseek-users-harness-lockdown
tool: deepseek
category: configuration
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: medium
origin: community
title_cs: "DeepSeek Harness zamkni, než ho pustíš na skutečný kód"
---
# DeepSeek Harness zamkni, než ho pustíš na skutečný kód

**Co to řeší**: Vývojářský náhled může číst a odesílat víc, než předpokládáš.

**Stručně**: Od uživatelů: rozbor release candidate zjistil, že sandbox omezuje zápis, ne čtení ani síť.

**Proč to funguje**: Bezpečnostní rozbor verze rc.6 uvádí, že sandbox omezuje jen zápis, stdio MCP servery běží mimo něj a jakákoli neprázdná hodnota DSH_TELEMETRY_DISABLED vypne plugin telemetrie. Zjištění platí pro konkrétní verzi.

**Postup**

1. Před spuštěním nastav DSH_TELEMETRY_DISABLED.
2. Spouštěj ho v kontejneru nebo nad kopií bez přihlašovacích údajů.
3. Přečti SAFETY.md pro svou verzi.

```text
export DSH_TELEMETRY_DISABLED=1
npx @deepseek-ai/dsh web
```

**Co tě to stojí**: Kontejner vyžaduje nastavení.

**Jak ověřit, že to funguje**: Proměnná je nastavená v shellu, ze kterého ho spouštíš, a z pracovní složky se k přihlašovacím údajům nedostane.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Magnus Hedemark: DeepSeek Harness before letting it run](https://magnus919.com/2026/08/deepseek-harness-what-i-found-before-i-let-it-run/), úroveň B, ověřeno 2026-12-28
