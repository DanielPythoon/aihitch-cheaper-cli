# Cheaper CLI Sessions · HUMAN → SYSTEM

A field guide for spending fewer tokens in AI coding CLIs without losing quality: **Claude Code**, **OpenAI Codex CLI** and **Antigravity CLI**.

**Live:** https://aihitch.cz/tools/cheaper-cli/ · [Česky níže](#česky)

<!-- lang:en -->

## What it is

- **83 tips** in a filterable library: 47 for Claude Code, 21 for Codex CLI, 9 for Antigravity CLI and 6 that apply across tools.
- Every tip records what it fixes, why it works, how to apply and verify it, what it costs you, its risk, the tool versions and billing modes it was checked on, and its sources. 78 tips are marked `VERIFIED`, 5 `REPORTED`.
- Long-form field guides in [English](site/FIELD_GUIDE_EN.md) and [Czech](site/FIELD_GUIDE_CS.md), a [prompt library](site/PROMPT_LIBRARY.md) and a [changelog watchlist](site/CHANGELOG_WATCH.md).
- A small, reproducible [measurement report](site/research/measurements.md) with the raw runs, the benchmark harness and the fixture generator. Savings are only stated where they were measured; everything else is labelled as a mechanism, not a number.

It is for people who use these CLIs every day, on a subscription or on the API, and want to know which habits actually change the bill.

## Repository layout

```
site/                     the static app, copied as-is to aihitch.cz/tools/cheaper-cli/
  index.html, assets/     UI (vanilla JS, no framework) and the built stylesheet
  *.md, tips/             guides and one Markdown card per tip (tips/ is generated)
  research/               findings.json (generated), sources, measurements, raw data and harness
src/styles.css            stylesheet source (Tailwind CSS 3.4 with shadcn/ui-style tokens)
scripts/build_findings.py the tip database: generates research/findings.json and tips/*.md
scripts/check.mjs         checks: findings schema, Markdown links, no em dash in Czech, no personal data
```

`scripts/build_findings.py` is the single source of truth for tips. Do not edit `site/tips/*.md` or `site/research/findings.json` by hand.

## Run locally

The app loads Markdown and JSON with `fetch`, so it needs a local web server (opening `index.html` from disk will not work). Either of these works without installing anything globally:

```bash
python3 -m http.server 8080 --directory site
# or
npx serve site
```

Then open http://localhost:8080 (or the address `serve` prints).

## Rebuild

Requirements: Node.js 20+ and Python 3.10+.

```bash
npm ci
npm run build                     # src/styles.css -> site/assets/app.css
python3 scripts/build_findings.py # scripts/build_findings.py -> site/research/findings.json, site/tips/*.md
node scripts/check.mjs            # repository checks
```

CI runs the same steps and fails if the generated files differ from what is committed.

## Contributing

New tips and corrections are welcome. Every tip needs a primary source and a local check against the CLI itself, see [CONTRIBUTING.md](CONTRIBUTING.md). Security issues: [SECURITY.md](SECURITY.md).

## License

- Code (`site/assets/app.js`, `src/`, `scripts/`, the `.py` and `.sh` files in `site/research/`, configuration): [MIT](LICENSE).
- Content (guides, tips, prompt library, research notes, measurement data, images): [CC BY 4.0](LICENSE-CONTENT). Reuse it freely, credit “Cheaper CLI Sessions by AI HITCH” with a link to https://aihitch.cz/tools/cheaper-cli/.

The soundtrack button links to a track on YouTube; no audio is included in this repository.

## Independence

This is an independent project by AI HITCH. It is not affiliated with, endorsed by or sponsored by Anthropic, OpenAI or Google. Claude, Claude Code, Codex, Gemini and Antigravity are trademarks of their respective owners.

---

<!-- lang:cs -->

## Česky

Praktický průvodce, jak v AI CLI pro programování utratit méně tokenů a neztratit kvalitu: **Claude Code**, **OpenAI Codex CLI** a **Antigravity CLI**.

**Živě:** https://aihitch.cz/tools/cheaper-cli/

### Co v repozitáři najdete

- **83 tipů** ve filtrovatelné knihovně: 47 pro Claude Code, 21 pro Codex CLI, 9 pro Antigravity CLI a 6 společných.
- Každý tip uvádí, co řeší, proč funguje, jak ho použít a ověřit, co vás stojí, jaké má riziko, na jakých verzích a tarifech byl ověřený a odkud informace pochází. 78 tipů má stav `VERIFIED`, 5 `REPORTED`.
- Delší průvodce [česky](site/FIELD_GUIDE_CS.md) a [anglicky](site/FIELD_GUIDE_EN.md), [knihovna promptů](site/PROMPT_LIBRARY.md) a [přehled sledovaných changelogů](site/CHANGELOG_WATCH.md).
- Malé, zopakovatelné [měření](site/research/measurements.md) se surovými daty, měřicím skriptem a generátorem testovacího projektu. Úsporu uvádíme jen tam, kde byla změřená. Jinde popisujeme mechanismus, ne číslo.

Je pro lidi, kteří tato CLI používají denně, s předplatným i přes API, a chtějí vědět, které návyky opravdu mění účet.

### Spuštění na vlastním počítači

Aplikace načítá Markdown a JSON přes `fetch`, potřebuje proto lokální webový server. Otevření `index.html` přímo z disku nefunguje. Stačí jedno z těchto, bez globální instalace:

```bash
python3 -m http.server 8080 --directory site
# nebo
npx serve site
```

Pak otevřete http://localhost:8080.

### Přegenerování tipů a stylů

Potřebujete Node.js 20+ a Python 3.10+.

```bash
npm ci
npm run build                     # src/styles.css -> site/assets/app.css
python3 scripts/build_findings.py # tipy -> site/research/findings.json a site/tips/*.md
node scripts/check.mjs            # kontroly repozitáře
```

Jediným zdrojem tipů je `scripts/build_findings.py`. Soubory `site/tips/*.md` a `site/research/findings.json` ručně neupravujte. CI spouští stejné kroky a selže, pokud se vygenerované soubory liší od commitu.

### Jak přispět

Nové tipy a opravy jsou vítané. Každý tip potřebuje primární zdroj a lokální ověření přímo v CLI, viz [CONTRIBUTING.md](CONTRIBUTING.md). Bezpečnostní problémy: [SECURITY.md](SECURITY.md).

### Licence

- Kód (`site/assets/app.js`, `src/`, `scripts/`, soubory `.py` a `.sh` v `site/research/`, konfigurace): [MIT](LICENSE).
- Obsah (průvodci, tipy, knihovna promptů, výzkumné poznámky, data z měření, obrázky): [CC BY 4.0](LICENSE-CONTENT). Můžete ho volně použít, uveďte „Cheaper CLI Sessions by AI HITCH“ s odkazem na https://aihitch.cz/tools/cheaper-cli/.

Tlačítko se soundtrackem jen odkazuje na skladbu na YouTube, repozitář žádnou nahrávku neobsahuje.

### Nezávislost

Jde o nezávislý projekt AI HITCH bez vazby na společnosti Anthropic, OpenAI nebo Google, které ho nepodporují ani nesponzorují. Claude, Claude Code, Codex, Gemini a Antigravity jsou ochranné známky svých vlastníků.
