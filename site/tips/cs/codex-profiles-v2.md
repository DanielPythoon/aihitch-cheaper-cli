---
id: codex-profiles-v2
tool: codex-cli
category: workflow
evidence: VERIFIED
applies_from: ">=0.134.0; verified on 0.149.0"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: seed-corrected
title_cs: "Použij oddělené profilové soubory v2"
---
# Použij oddělené profilové soubory v2

**Co to řeší**: Staré příklady s [profiles.fast] potichu popisují model konfigurace, který byl odstraněn.

**Stručně**: Aktuální profily Codexu jsou v $CODEX_HOME/<name>.config.toml a vybírají se přes --profile.

**Proč to funguje**: Od Codexu 0.134.0 jsou profily samostatné soubory, ne tabulky uvnitř config.toml.

**Postup**

1. V ~/.codex vytvoř fast.config.toml, default.config.toml a deep.config.toml.
2. Do každého dej jen zamýšlená přepsání.
3. Spouštěj s --profile fast/default/deep.

```text
# ~/.codex/fast.config.toml
model_reasoning_effort = "low"
plan_mode_reasoning_effort = "low"

# launch
codex --profile fast
```

**Co tě to stojí**: Důvěryhodný projektový .codex/config.toml přebíjí hodnoty profilu a nesmí nastavovat klíče providera ani přihlašovacích údajů.

**Jak ověřit, že to funguje**: Spusť codex --profile fast a potvrď, že nehlásí neznámou zastaralou tabulku.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zachycený antivzor**: Zastaralá tabulka [profiles.name] a klíč profile na nejvyšší úrovni v současném Codexu už nefungují.

**Vyřešené rozpory**

- Původní zadání předpokládalo, že profily jsou tabulky v config.toml; současná primární dokumentace tuto syntaxi výslovně nahrazuje.

**Zdroje**

- [Codex advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), úroveň A, ověřeno 2026-12-27
