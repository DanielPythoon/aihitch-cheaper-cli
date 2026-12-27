---
id: codex-cache-fast-service-tier
tool: codex-cli
category: cache-economics
evidence: VERIFIED
applies_from: "Codex CLI 0.166.0+"
verified: 2026-12-27
effort: 5 min
savings: unquantified
risk: low
origin: new
title_cs: "Nezaměňuj rychlost za úsporu u service_tier a fast_mode"
---
# Nezaměňuj rychlost za úsporu u service_tier a fast_mode

**Co to řeší**: Když necháš vybranou rychlou úroveň (service_tier = "fast" nebo /fast), běžná práce pálí kapacitu tarifu rychleji.

**Stručně**: Fast mode bere za rychlost víc kreditů či limitu tarifu; Standard je výchozí a levnější volba, když na čase nezáleží.

**Proč to funguje**: Úroveň rychlosti vybírá service_tier nebo příkaz /fast a CLI si volbu uloží. [features] fast_mode jen zapíná ovládání Fast (ve výchozím stavu zapnuté) a žádnou úroveň nevybírá. Vyšší sazby platí při přihlášení přes ChatGPT; v ChatGPT Business se Fast do 31. prosince 2026 účtuje standardní sazbou. K 27. prosinci 2026 čerpá Fast zahrnutý limit 2x až 2,5x rychleji než Standard. Ultrafast ho čerpá 6x (GPT-6.2 Astra a Sol) nebo 8x (GPT-6 Astra, GPT-6.1 Sol); z dokoupených kreditů stojí Ultrafast u GPT-6.2 do 28. února 2027 trojnásobek a od 1. března 2027 šestinásobek.

**Postup**

1. Pro běžnou práci nech výchozí úroveň Standard.
2. Ultrafast ber jako výjimku pro urgentní tahy a nejdřív si ověř aktuální násobitel.
3. /fast používej jen pro časově kritické interaktivní ladění a potom ho zadej znovu, čímž se vrátíš na Standard.
4. Zkontroluj, že žádná konfigurace ani profil nenastavuje service_tier = "fast" pro dávkové úlohy a úlohy na pozadí.

```text
# in a session: select Fast, repeat to return to Standard
/fast

# or remove the Fast controls, ~/.codex/config.toml
[features]
fast_mode = false
```

**Co tě to stojí**: Standardní úroveň odpovídá pomaleji než fast mode.

**Jak ověřit, že to funguje**: Na srovnatelných úlohách porovnej v /status spotřebu kreditů na úrovni Standard a Fast.

**Doklad úspory**: nevyčíslená; Mechanismus ověřen; velikost úspory závisí na úloze a repozitáři.

**Kontrola kvality**: neuplatňuje se

**Zdroje**

- [Codex speed modes](https://learn.chatgpt.com/docs/agent-configuration/speed), úroveň A, ověřeno 2026-12-27
- [Codex pricing](https://learn.chatgpt.com/docs/pricing), úroveň A, ověřeno 2026-12-27
- [Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference), úroveň A, ověřeno 2026-12-27
