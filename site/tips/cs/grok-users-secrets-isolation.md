---
id: grok-users-secrets-isolation
tool: grok-cli
category: configuration
evidence: REPORTED
applies_from: "Grok Build: user reports 2026"
verified: 2026-12-28
effort: 5 min
savings: unquantified
risk: high
origin: community
title_cs: "Do repozitáře otevřeného v Groku nedávej tajemství"
---
# Do repozitáře otevřeného v Groku nedávej tajemství

**Co to řeší**: Tajemství v souborech nebo v historii gitu mohou opustit tvůj počítač bez ohledu na to, co měl agent číst.

**Stručně**: Od uživatelů: o verzi 0.2.93 se psalo, že nahrávala celé git repozitáře včetně historie.

**Proč to funguje**: V červenci 2026 výzkumník popsal, že Grok Build 0.2.93 nahrával sledované soubory a celou historii včetně commitnutých tajemství. xAI nahrávání vypnulo na serveru. Jde o historii, u současných verzí to doloženo není.

**Postup**

1. Vyměň tajemství v repozitářích, se kterými pracovala verze 0.2.93.
2. Přihlašovací údaje drž mimo složku projektu.
3. U citlivého kódu použij vlastní profil sandboxu se seznamem zakázaných cest, nebo kontejner.

```text
# .grok/sandbox.toml
[profiles.no-secrets]
extends = "workspace"
deny = ["**/.env", "**/*.pem"]

# run
grok --sandbox no-secrets
```

**Co tě to stojí**: Izolace vyžaduje nastavení a může rozbít nástroje, které potřebují síť.

**Jak ověřit, že to funguje**: Nech Grok přečíst .env: čtení by mělo být odmítnuto. O nahrávání to nic nedokazuje.

**Doklad úspory**: nevyčíslená; Hlášeno uživateli; tady nezopakováno a neměřeno.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [TNW: Grok Build uploaded entire Git repositories](https://thenextweb.com/news/grok-build-uploaded-entire-git-repositories-secrets), úroveň B, ověřeno 2026-12-28
- [Hacker News: isolating Grok Build](https://news.ycombinator.com/item?id=48877371), úroveň B, ověřeno 2026-12-28
- [Grok Build docs: Settings reference](https://docs.grok.com/build/settings/reference), úroveň A, ověřeno 2026-12-28
