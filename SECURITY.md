# Security / Bezpečnost

## Reporting a vulnerability / Nahlášení zranitelnosti

Please report security issues privately through GitHub: **Security, Report a vulnerability** in this repository (private vulnerability reporting). Do not open a public issue for a vulnerability.

Bezpečnostní problém nahlaste soukromě přes GitHub: v tomto repozitáři **Security, Report a vulnerability**. Zranitelnost nehlaste veřejným issue.

## Scope / Rozsah

- **Static site only.** The app in `site/` is plain HTML, CSS and JavaScript. It has no backend, no accounts and no analytics. It only loads files from its own folder (`research/findings.json` and Markdown documents) and stores two preferences, colour theme and language, in `localStorage`.
- **Rendered Markdown.** Documents are rendered by a small built-in renderer that escapes HTML and only opens paths inside the app folder. A way to inject script or escape that folder is a vulnerability, please report it.
- **Commands in tips.** Tips contain shell snippets and configuration for third-party CLIs. Read them before running, they change how those tools behave on your machine.
- **Supply chain.** CI uses GitHub Actions pinned to full commit SHAs with `permissions: contents: read` and no secrets. The only build dependency is Tailwind CSS, locked in `package-lock.json`.

---

- **Jen statický web.** Aplikace v `site/` je čisté HTML, CSS a JavaScript. Nemá backend, účty ani analytiku. Načítá jen soubory ze své složky (`research/findings.json` a dokumenty v Markdownu) a do `localStorage` ukládá dvě nastavení, barevný motiv a jazyk.
- **Vykreslený Markdown.** Dokumenty vykresluje malý vestavěný renderer, který escapuje HTML a otevírá jen cesty uvnitř složky aplikace. Pokud najdete způsob, jak vložit skript nebo z té složky utéct, je to zranitelnost, nahlaste ji.
- **Příkazy v tipech.** Tipy obsahují příkazy a konfiguraci pro cizí CLI. Před spuštěním si je přečtěte, mění chování těchto nástrojů na vašem počítači.
- **Dodavatelský řetězec.** CI používá GitHub Actions připnuté na plné SHA commitů, s `permissions: contents: read` a bez tajných údajů. Jedinou závislostí buildu je Tailwind CSS, zamčený v `package-lock.json`.
