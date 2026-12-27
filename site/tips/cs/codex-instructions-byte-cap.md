---
id: codex-instructions-byte-cap
tool: codex-cli
category: instruction-layer
evidence: VERIFIED
applies_from: "Codex CLI 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Ber byte cap pro AGENTS.md jako rozpočet"
---
# Ber byte cap pro AGENTS.md jako rozpočet

**Co to řeší**: Hluboký strom překrývajících se souborů AGENTS.md může potichu vytlačit nebo přebít užitečné pokyny z kořene.

**Stručně**: Codex skládá vrstvené instrukce do project_doc_max_bytes; hlídej velikost i precedenci.

**Proč to funguje**: Pokyny se spojují od kořene k aktuálnímu adresáři, bližší soubory mají přednost a zdokumentovaný výchozí strop je 32 KiB.

**Postup**

1. Změř součet bajtů na běžných pracovních cestách.
2. Doménová pravidla přesuň blíž k jejich adresářům.
3. project_doc_max_bytes měň až po odstranění duplicit.

```text
find .. -name AGENTS.md -print -exec wc -c {} \;
```

**Co tě to stojí**: Zvýšení stropu zvětší trvale načtený kontext.

**Jak ověřit, že to funguje**: Spusť Codex ze dvou podadresářů a potvrď, že platné pokyny i celkový počet bajtů odpovídají očekávání.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md), úroveň A, ověřeno 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
