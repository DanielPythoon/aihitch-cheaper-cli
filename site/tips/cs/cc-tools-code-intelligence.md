---
id: cc-tools-code-intelligence
tool: claude-code
category: tool-layer
evidence: VERIFIED
applies_from: "Claude Code 2.1.238"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Pro navigaci symbolů použij code intelligence"
---
# Pro navigaci symbolů použij code intelligence

**Co to řeší**: Textové hledání přetížených názvů vytváří nepodstatný výstup nástrojů a tahy navíc.

**Stručně**: Semantický skok může ve velkém repu nahradit opakované grep-read-guess smyčky.

**Proč to funguje**: Pluginy pro porozumění kódu vracejí definice a reference přímo, pokud jazykový server projektu rozumí.

**Postup**

1. Nainstaluj jen jazykový plugin, který repozitář potřebuje.
2. U známých symbolů dej přednost přechodu na definici a referencím.
3. U generovaného nebo dynamického kódu se vrať k textovému hledání.

```text
/plugin
```

**Co tě to stojí**: Spuštění a indexace jazykového serveru spotřebovávají lokální zdroje. Generovaný nebo metaprogramovaný kód se nemusí podařit dohledat.

**Jak ověřit, že to funguje**: Na pevně dané úloze se symboly porovnej volání nástrojů a správnost nalezených míst s pluginem a bez něj.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
