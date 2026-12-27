---
id: cc-workflow-disable-recap
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: low
origin: new
title_cs: "Vypni rekapitulaci po návratu"
---
# Vypni rekapitulaci po návratu

**Co to řeší**: Rekapitulace, kterou nečteš, je požadavek na pozadí navíc.

**Stručně**: awaySummaryEnabled: false zruší jednořádkovou rekapitulaci po návratu k terminálu.

**Proč to funguje**: Rekapitulace je v interaktivních sessions ve výchozím stavu zapnutá a s -p se nikdy nezobrazuje.

**Postup**

1. Nastav daný klíč, nebo v /config vypni Session recap.

```text
{
  "awaySummaryEnabled": false
}
```

**Co tě to stojí**: Poslední zprávy si přečteš sám. Úspora je malá.

**Jak ověřit, že to funguje**: Odejdi od terminálu na pár minut a potvrď, že se žádná rekapitulace neobjeví.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), úroveň A, ověřeno 2026-12-27
