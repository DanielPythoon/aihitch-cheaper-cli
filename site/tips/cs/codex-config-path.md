---
id: codex-config-path
tool: codex-cli
category: configuration
evidence: VERIFIED
applies_from: "Codex CLI 0.175.0+ for the -c deprecation"
verified: 2026-12-27
effort: 2 min
savings: unquantified
risk: low
origin: seed
title_cs: "Upravuj konfiguraci Codexu, ne Claude"
---
# Upravuj konfiguraci Codexu, ne Claude

**Co to řeší**: Články o více nástrojích často dávají klíče Codexu do ~/.claude/settings.json, kde nic nedělají.

**Stručně**: Codex čte ~/.codex/config.toml a důvěryhodné projektové .codex/config.toml soubory.

**Proč to funguje**: Codex má vlastní hierarchii TOML a vlastní pravidla přednosti.

**Postup**

1. Osobní výchozí hodnoty dej do uživatelské konfigurace.
2. Pravidla repozitáře, která se commitují, dej do projektové konfigurace.
3. Nespoléhej na -c: od 0.175 je zastaralý a omezený na starší klíče.
4. Účinek ověřuj přes codex debug prompt-input; --strict-config funguje u codex, exec a review, ne u debug.

```text
$EDITOR ~/.codex/config.toml
```

**Co tě to stojí**: Uživatelská konfigurace je globální, zatímco projektová se respektuje jen podle zdokumentovaných pravidel důvěry.

**Jak ověřit, že to funguje**: Spusť codex debug prompt-input před změnou project_doc_max_bytes a po ní.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Úpravou ~/.claude/settings.json nelze Codex CLI nakonfigurovat.

**Zdroje**

- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
- [Codex basic configuration](https://learn.chatgpt.com/docs/config-file/config-basic), úroveň A, ověřeno 2026-12-27
- [Codex CLI 0.175.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.175.0), úroveň A, ověřeno 2026-12-27
