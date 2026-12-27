---
id: codex-workflow-ephemeral-clean
tool: codex-cli
category: workflow
evidence: VERIFIED
applies_from: "Codex CLI 0.180.0+ for --effort"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Pro čisté skripty použij --ephemeral a --ignore-user-config"
---
# Pro čisté skripty použij --ephemeral a --ignore-user-config

**Co to řeší**: MCP servery a pravidla z globálního ~/.codex/config.toml potichu nafukují headless úlohy, které mají být deterministické a štíhlé.

**Stručně**: Jednorázové skripty přes codex exec spouštěj bez ukládání historie a bez balastu z osobní konfigurace.

**Proč to funguje**: --ephemeral vynechá ukládání session na disk; --ignore-user-config a --ignore-rules nepustí osobní konfiguraci a pravidla dovnitř, takže se běh řídí přepínači na příkazové řádce.

**Postup**

1. Do CI a jednorázových shellových pipeline přidej --ephemeral.
2. Když nepotřebuješ osobní MCP servery, přidej --ignore-user-config.
3. Předávej výslovně -m, -s read-only a od 0.180+ i --effort.

```text
codex exec --ephemeral --ignore-user-config -s read-only --effort low --json 'Check package scripts'
```

**Co tě to stojí**: Běh s --ephemeral později nelze obnovit. Přihlášení se pořád čte z CODEX_HOME.

**Jak ověřit, že to funguje**: Ověř, že se nezapsal žádný nový rollout soubor session a že platí jen výslovné přepínače.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), úroveň A, ověřeno 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
- [Codex CLI 0.180.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.180.0), úroveň A, ověřeno 2026-12-27
