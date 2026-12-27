---
id: cc-reasoning-max-effort-cap
tool: claude-code
category: reasoning-budget
evidence: VERIFIED
applies_from: "Claude Code 2.1.267+"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: new
title_cs: "Strop effortu nastav přes maxEffortLevel"
---
# Strop effortu nastav přes maxEffortLevel

**Co to řeší**: Jedno zapomenuté xhigh utrácí u každé další úlohy.

**Stručně**: maxEffortLevel zastropuje /effort, --effort, frontmatter i výchozí úroveň modelu. Strop pro model patří do modelSettings.

**Proč to funguje**: Strop uplatňuje klient, takže ho některé požadavky mohou překročit; vyhrává nejnižší strop napříč úrovněmi nastavení.

**Postup**

1. Nastav strop, který chceš pro každodenní práci.
2. Model pro návrhovou práci ze stropu vyjmi přes modelSettings.
3. Pro tým použij spravovaná nastavení.

```text
{
  "maxEffortLevel": "high"
}
```

**Co tě to stojí**: Těžký problém může potřebovat právě úroveň, kterou jsi zablokoval.

**Jak ověřit, že to funguje**: Zkus /effort max a potvrď, že je omezený.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Claude Code settings reference](https://code.claude.com/docs/en/settings-reference), úroveň A, ověřeno 2026-12-27
