---
id: cc-workflow-bare-scripts
tool: claude-code
category: workflow
evidence: VERIFIED
applies_from: "Claude Code 2.1.332"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Pro lehké skripty použij --bare"
---
# Pro lehké skripty použij --bare

**Co to řeší**: Automatizované úlohy claude -p dědí interaktivní úpravy, hooky a režii CLAUDE.md, které nepotřebují.

**Stručně**: Minimální režim přeskočí hooky, LSP, synchronizaci pluginů, auto-memory, keychain i automatické načítání CLAUDE.md.

**Proč to funguje**: --bare nastaví CLAUDE_CODE_SIMPLE=1 a vyžaduje výslovné přepínače pro kontext a k tomu ANTHROPIC_API_KEY nebo apiKeyHelper.

**Postup**

1. U deterministických úloh claude -p předávej --bare.
2. Přes --append-system-prompt nebo --mcp-config dodej jen přesně potřebný kontext.
3. Přihlašuj se pomocí ANTHROPIC_API_KEY nebo apiKeyHelper, protože OAuth a klíčenka se přeskakují.

```text
claude -p --bare --model haiku --effort low 'Summarize git diff --stat'
```

**Co tě to stojí**: Neumí číst přihlašovací údaje z OAuth ani z klíčenky macOS. Vynechá projektový CLAUDE.md, pokud ho nedodáš. Hooky v bare režimu nikdy neběží, ani když je předáš přes --settings nebo plugin, takže --bare nepoužívej tam, kde hook slouží jako bezpečnostní pojistka.

**Jak ověřit, že to funguje**: Spusť claude -p --bare --output-format json a potvrď, že na startu chybí kontext navíc i hooky.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), úroveň A, ověřeno 2026-12-27
- [Manage costs effectively](https://code.claude.com/docs/en/costs), úroveň A, ověřeno 2026-12-27
