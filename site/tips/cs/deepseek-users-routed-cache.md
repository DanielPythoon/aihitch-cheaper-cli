---
id: deepseek-users-routed-cache
tool: deepseek
category: measurement
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "U přeprodávaných endpointů sleduj cache po jednotlivých požadavcích"
---
# U přeprodávaných endpointů sleduj cache po jednotlivých požadavcích

**Co to řeší**: Průměrný podíl zásahů schová jednotlivé požadavky, které znovu čtou celou konverzaci.

**Stručně**: Od uživatelů: pár ztracených prefixů může dělat čtvrtinu účtu, i když průměr vypadá dobře.

**Proč to funguje**: Hlášení z hostované cesty (OpenCode Go s deepseek-v4.1-flash) našlo 25 z 1 526 velkých požadavků bez cache, asi 25 % nákladů, zatímco zbytek měl průměrně 99 %. Podezření je na přepínání backendů, potvrzené není.

**Postup**

1. Vyexportuj spotřebu po požadavcích.
2. Hledej uprostřed session požadavky s čtením z cache kolem nuly.
3. Stejnou práci porovnej s přímým API DeepSeeku.

```text
# look at cache read tokens per request, not only the session average
```

**Co tě to stojí**: Porovnávání endpointů stojí tokeny.

**Jak ověřit, že to funguje**: Na endpointu, který si necháš, je požadavků bez cache téměř nula.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [opencode issue 75994: cached prefix lost on a hosted route](https://github.com/anomalyco/opencode/issues/75994), úroveň B, ověřeno 2026-12-28
