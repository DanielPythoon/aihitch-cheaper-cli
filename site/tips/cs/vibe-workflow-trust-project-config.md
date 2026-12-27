---
id: vibe-workflow-trust-project-config
tool: mistral-vibe
category: workflow
evidence: VERIFIED
applies_from: "Mistral Vibe 3.2.9"
verified: 2026-12-27
effort: 1 min
savings: unquantified
risk: medium
origin: new
title_cs: "V CI přidej --trust, jinak se konfigurace projektu ignoruje"
---
# V CI přidej --trust, jinak se konfigurace projektu ignoruje

**Co to řeší**: Limity a modely, které fungují na tvém stroji, se na CI runneru potichu neuplatní.

**Stručně**: vibe -p se na důvěru neptá, takže .vibe/config.toml nedůvěryhodné složky i s úspornými pravidly nenačte.

**Proč to funguje**: Lokální konfigurace projektu se načítá jen z důvěryhodných složek; --trust označí pracovní adresář za důvěryhodný pro jedno spuštění.

**Postup**

1. Do CI běhů nad vlastními repozitáři přidej --trust.
2. Nikdy ho nepoužívej na kód, kterému nevěříš: spustily by se projektové hooky.

```text
vibe -p 'task' --trust --output-dir out
```

**Co tě to stojí**: --trust u cizího repozitáře nechá působit jeho hooky a konfiguraci.

**Jak ověřit, že to funguje**: V out/export.json zkontroluj platnou konfiguraci.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Mistral Vibe 3.2.9 built-in reference (SKILL.md)](https://github.com/mistralai/mistral-vibe/blob/41cad90b80efbb33d2f6f6d23acca4cdef74d737/vibe/plugins/builtins/vibe/skills/vibe/SKILL.md), úroveň A, ověřeno 2026-12-27
