---
id: grok-users-third-party-oauth
tool: grok-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Zkontroluj, na jaký endpoint chodí cizí nástroje s tvým xAI účtem"
---
# Zkontroluj, na jaký endpoint chodí cizí nástroje s tvým xAI účtem

**Co to řeší**: Jiný nástroj přihlášený tvým účtem může narazit na limit free tarifu nebo rychlostní limit, i když v předplatném místo je.

**Stručně**: Od uživatelů: api.x.ai a proxy pro CLI mohou čerpat z různých limitů.

**Proč to funguje**: Pull request v hermes-agent popsal, že api.x.ai naráželo na limity free tarifu, zatímco cli-chat-proxy.grok.com čerpal z předplatného. O příčinu se vedl spor: jeden účastník ji viděl v limitu požadavků za minutu.

**Postup**

1. V poznámkách k vydání nástroje zjisti, jaký xAI endpoint používá.
2. Nástroj aktualizuj.
3. Po zkušebním běhu zkontroluj /usage.

```text
/usage
```

**Co tě to stojí**: Přihlášení v cizím nástroji znamená další program s tvým tokenem.

**Jak ověřit, že to funguje**: Spotřeba z cizího nástroje se objeví ve fondu, který čekáš.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [hermes-agent PR 90148: xAI OAuth endpoints](https://github.com/NousResearch/hermes-agent/pull/90148), úroveň B, ověřeno 2026-12-28
