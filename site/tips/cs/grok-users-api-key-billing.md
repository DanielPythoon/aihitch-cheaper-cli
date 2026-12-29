---
id: grok-users-api-key-billing
tool: grok-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Zkontroluj, jestli ti session v Groku neúčtuje XAI_API_KEY"
---
# Zkontroluj, jestli ti session v Groku neúčtuje XAI_API_KEY

**Co to řeší**: Klíč, který zůstal po skriptu, může způsobit, že za interaktivní práci platíš, i když bylo čekáno krytí předplatným.

**Stručně**: Od uživatelů: exportovaný klíč může přesunout práci z předplatného na sazby API.

**Proč to funguje**: Vývojářský návod uvádí, že přihlášení přes XAI_API_KEY se účtuje sazbami API a předplatné nečerpá. Jiný zdroj tvrdí, že má přednost přihlášená session. Ověř, co platí u tvé verze.

**Postup**

1. Zkontroluj, jestli je proměnná nastavená, aniž vypíšeš hodnotu.
2. Před interaktivní prací ji zruš.
3. Spusť /usage a porovnej se stránkou účtování.

```text
[ -n "$XAI_API_KEY" ] && echo "XAI_API_KEY is set"
unset XAI_API_KEY
```

**Co tě to stojí**: Skripty, které klíč potřebují, si ho musí nastavit samy.

**Jak ověřit, že to funguje**: Po krátké session je spotřeba tam, kde ji čekáš: v předplatném, nebo v účtování API.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Flavio Copes: Grok Build guide](https://flaviocopes.com/grok-build/), úroveň B, ověřeno 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
