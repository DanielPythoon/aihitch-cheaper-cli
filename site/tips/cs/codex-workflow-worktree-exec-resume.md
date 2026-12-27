---
id: codex-workflow-worktree-exec-resume
tool: codex-cli
category: workflow
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0–0.172.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Izoluj větve přes --worktree, --output-schema a codex review"
---
# Izoluj větve přes --worktree, --output-schema a codex review

**Co to řeší**: Míchání implementace, kontroly diffu a nesouvisejících oprav v jednom vlákně nafukuje historii a vyvolává předčasnou kompakci.

**Stručně**: Hlavní vlákno nezahltíš, když paralelní práci dáš do --worktree, revize přes codex review a navázání přes codex exec resume.

**Proč to funguje**: --worktree oddělí stav gitu; codex review spouští neinteraktivní kontroly; codex exec resume (0.172.0+) obnoví sandbox i pracovní adresář.

**Postup**

1. Paralelní úlohy spouštěj přes codex --worktree.
2. U rozpracovaných změn spouštěj codex review, místo abys vkládal git diff do chatu.
3. Pro strojově kontrolovatelnou automatizaci použij codex exec s --output-schema a -o result.json.

```text
codex review --uncommitted
codex exec --output-schema schema.json -o result.json 'Audit diff'
```

**Co tě to stojí**: Každá session s --worktree si zahřívá vlastní kontext.

**Jak ověřit, že to funguje**: Potvrď, že result.json odpovídá schématu a kontext hlavní session zůstal nedotčený.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees), úroveň A, ověřeno 2026-12-27
- [Codex source: shared CLI options (rust-v0.180.0)](https://github.com/openai/codex/blob/rust-v0.180.0/codex-rs/utils/cli/src/shared_options.rs), úroveň A, ověřeno 2026-12-27
- [Codex code review](https://learn.chatgpt.com/docs/code-review), úroveň A, ověřeno 2026-12-27
- [Codex non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode), úroveň A, ověřeno 2026-12-27
- [Codex CLI releases](https://github.com/openai/codex/releases), úroveň A, ověřeno 2026-12-27
