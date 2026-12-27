---
id: agy-cache-compact-keeps-prefix
tool: agy-cli
category: cache-economics
evidence: REPORTED
applies_from: "Antigravity CLI 1.5.20 (needs 1.4.4+)"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Místo nového vkládání kontextu použij /compact"
---
# Místo nového vkládání kontextu použij /compact

**Co to řeší**: Uživatelé restartují a vkládají kontext zpátky a platí za prefix mimo cache, i když by ho kompakce zachovala.

**Stručně**: Kompaktování zachová deklarace nástrojů, takže API modelu může znovu použít cacheovaný začátek promptu.

**Proč to funguje**: Od 1.4.4 si /compact i automatická kompakce nechávají v požadavcích na shrnutí deklarace nástrojů, takže API modelu znovu použije svůj prefix promptu v cache. Nová session s vloženým kontextem začíná tento prefix od nuly.

**Postup**

1. Kompaktuj na hranicích fází; údaje, které nesmíš ztratit, si drž v poznámce nebo v souboru s předávkou.
2. Novou session spouštěj, jen když se úloha opravdu mění.
3. Zkontroluj /context před a po.

```text
/compact Continue with the next failing test
```

**Co tě to stojí**: Shrnutí je ztrátové; podrobnosti, které nejsou zapsané jinde, mohou zmizet.

**Jak ověřit, že to funguje**: Porovnej /context před kompakcí a po ní a zkontroluj, že další tah odpoví bez dlouhého studeného startu.

**Doklad úspory**: nevyčíslená; Changelog uvádí opětovné použití cache; samotný zásah do cache měřen nebyl.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [antigravity-cli CHANGELOG](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md), úroveň A, ověřeno 2026-12-27
- [Antigravity docs: Managing conversations](https://antigravity.google/docs/cli/conversations), úroveň A, ověřeno 2026-12-27
