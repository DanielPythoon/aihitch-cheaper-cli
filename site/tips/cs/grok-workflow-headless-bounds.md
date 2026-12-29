---
id: grok-workflow-headless-bounds
tool: grok-cli
category: workflow
evidence: REPORTED
applies_from: "Grok Build (docs 2026-12-28)"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Ohranič bezobslužné běhy grok -p"
---
# Ohranič bezobslužné běhy grok -p

**Co to řeší**: Bezobslužný běh se může zacyklit nebo hledat na webu dlouho poté, co to přestalo být k užitku.

**Stručně**: Omez počet tahů, vypni nepotřebné hledání na webu a čti výstup v JSON.

**Proč to funguje**: grok -p spustí jeden prompt. --max-turns omezí počet tahů, --disable-web-search vypne hledání, --output-format json vrátí jeden objekt a --no-auto-update přeskočí kontrolu aktualizací. XAI_API_KEY slouží pro CI a účtuje se jako API.

**Postup**

1. Nastav --max-turns podle úkolu.
2. Na lokální práci přidej --disable-web-search.
3. V nedůvěryhodném repozitáři nepřidávej --always-approve.

```text
grok --no-auto-update -p "List TODO comments" --max-turns 5 --disable-web-search --output-format json
```

**Co tě to stojí**: Nízký limit tahů může běh ukončit před dokončením úkolu.

**Jak ověřit, že to funguje**: Běh skončí v rámci limitu tahů a vrátí jeden objekt JSON.

**Doklad úspory**: nevyčíslená; Mechanismus je zdokumentovaný; úspora tokenů měřena nebyla.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Grok Build docs: Headless and scripting](https://docs.grok.com/build/cli/headless-scripting), úroveň A, ověřeno 2026-12-28
- [Grok Build docs: CLI reference](https://docs.grok.com/build/cli/reference), úroveň A, ověřeno 2026-12-28
