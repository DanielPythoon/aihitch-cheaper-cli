---
id: deepseek-users-plugin-prefix
tool: deepseek
category: cache-economics
evidence: REPORTED
applies_from: "DeepSeek: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: community
title_cs: "Než obviníš poskytovatele, zkontroluj vlastní pluginy a hooky"
---
# Než obviníš poskytovatele, zkontroluj vlastní pluginy a hooky

**Co to řeší**: Cokoli, co vkládá měnící se hodnotu blízko začátku promptu, udělá z levného vstupu z cache plnohodnotný.

**Stručně**: Od uživatelů: plugin, který psal velikost session do system promptu, srazil čtení z cache na 14,6 %.

**Proč to funguje**: V issue projektu OpenCode autor obvinil poskytovatele a pak našel vlastní plugin, který v každém tahu přidával do systémové připomínky velikost session. S ním bylo čtení z cache 14,6 %, se stálým textem 97,7 %.

**Postup**

1. Vypni pluginy a hooky, které přidávají text do system promptu.
2. Zopakuj stejnou práci a porovnej čtení z cache.
3. Datum, počítadla a id buildu dej na konec uživatelské zprávy.

```text
opencode
# compare cache read tokens with and without the plugin
```

**Co tě to stojí**: Přijdeš o připomínky, které plugin přidával.

**Jak ověřit, že to funguje**: Tokeny čtené z cache zůstávají vysoké i v dalších tazích.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [opencode issue 58175: plugin changed the system prompt](https://github.com/anomalyco/opencode/issues/58175), úroveň B, ověřeno 2026-12-28
