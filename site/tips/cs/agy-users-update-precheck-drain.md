---
id: agy-users-update-precheck-drain
tool: agy-cli
category: cost-guardrails
evidence: REPORTED
applies_from: "Antigravity CLI: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Než začneš hledat chybu v promptech, aktualizuj agy"
---
# Než začneš hledat chybu v promptech, aktualizuj agy

**Co to řeší**: Kvóta může ubývat mnohem rychleji, než vysvětlují tvoje vlastní požadavky.

**Stručně**: Od uživatelů: bezpečnostní kontrola na pozadí dříve odčerpávala kvótu tarifu; novější verze to změnily.

**Proč to funguje**: Issue 1886 popsalo zhruba 2,6násobnou spotřebu na 1.5.17: když kontrola na pozadí narazila na HTTP 429, každé volání nástroje znovu posuzoval větší model. Issue je zavřené, správce hlásí opravu v novějších verzích, ale jeden uživatel problém viděl ještě 22. prosince 2026.

**Postup**

1. Zkontroluj agy --version a spusť agy update.
2. Po aktualizaci porovnej úbytek kvóty na stejném malém úkolu.
3. Když trvá, nahlas ho s výřezem logu bez údajů o účtu.

```text
agy --version
agy update
```

**Co tě to stojí**: Aktualizace může změnit chování, na které spoléháš.

**Jak ověřit, že to funguje**: Na stejném úkolu po aktualizaci ubude v /usage méně.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [antigravity-cli issue 1886: safety pre-check quota drain](https://github.com/google-antigravity/antigravity-cli/issues/1886), úroveň B, ověřeno 2026-12-28
