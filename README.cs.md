<!-- lang:cs -->
# Levnější CLI sessions · HUMAN → SYSTEM

[![check](https://github.com/DanielPythoon/aihitch-cheaper-cli/actions/workflows/check.yml/badge.svg)](https://github.com/DanielPythoon/aihitch-cheaper-cli/actions/workflows/check.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT)

Praktický průvodce, jak v AI CLI pro programování utratit méně tokenů a neztratit kvalitu: **Claude Code**, **OpenAI Codex CLI**, **Mistral Vibe**, **Antigravity CLI**, **Grok Build**, **DeepSeek** (API v terminálu), **GitHub Copilot CLI**, **Gemini CLI** a **OpenCode**.

**Živě:** https://aihitch.cz/tools/cheaper-cli/ · **English:** [README.md](README.md)

![Knihovna Levnější CLI sessions: filtrovatelné karty tipů](docs/screenshot-cs.jpg)

## Začněte za tři minuty

1. Otevřete [knihovnu](https://aihitch.cz/tools/cheaper-cli/?view=library&lang=cs) a vyberte své CLI.
2. Seřaďte tipy podle dopadu a vezměte jeden, který odpovídá tomu, co dnes děláte.
3. Použijte ho, spusťte kontrolu uvedenou na kartě a nechte si ho jen tehdy, když výsledek zůstane stejně dobrý.

Jeden návyk pro každé CLI na začátek:

| CLI | Návyk | Karta |
|---|---|---|
| Claude Code | `/clear` mezi nesouvisejícími úkoly | [cc-context-clear-unrelated](site/tips/cs/cc-context-clear-unrelated.md) |
| Codex CLI | Nízký effort na rutinní práci | [codex-reasoning-effort](site/tips/cs/codex-reasoning-effort.md) |
| Mistral Vibe | Doplňte ceny modelů, jinak `--max-price` nic nehlídá | [vibe-budget-price-limit-needs-prices](site/tips/cs/vibe-budget-price-limit-needs-prices.md) |
| Antigravity CLI a další | Všechny karty, filtr podle nástroje | [knihovna](https://aihitch.cz/tools/cheaper-cli/?view=library&lang=cs) |

## Co v repozitáři najdete

- **225 tipů** ve filtrovatelné knihovně: 63 pro Claude Code, 33 pro Codex CLI, 30 pro Mistral Vibe, 24 pro Antigravity CLI, 18 pro Grok Build, 16 pro DeepSeek, 9 pro Copilot CLI, 9 pro OpenCode, 8 pro Gemini CLI a 15 společných, včetně postupů s gitem, které fungují s každým CLI.
- [Začni tady](site/START_HERE_CS.md): prvních pět kroků, srovnávací tabulka, recepty a hotové soubory s pravidly.
- Každý tip uvádí, co řeší, proč funguje, jak ho použít a ověřit, co vás stojí, jaké má riziko, na jakých verzích a tarifech byl ověřený a odkud informace pochází. 170 tipů má stav `VERIFIED`, 55 `REPORTED`. 19 tipů pochází od uživatelů (issues, fóra, Hacker News, blogy) a vyfiltruje je situace „Tipy od uživatelů“.
- Delší průvodce [česky](site/FIELD_GUIDE_CS.md) a [anglicky](site/FIELD_GUIDE_EN.md) pro Claude Code, Codex CLI a Antigravity CLI (Mistral Vibe najdete v Začni tady a v knihovně), [knihovna promptů](site/PROMPT_LIBRARY.md) a [přehled sledovaných changelogů](site/CHANGELOG_WATCH.md).
- Malé, zopakovatelné [měření](site/research/measurements.md) se surovými daty, měřicím skriptem a generátorem testovacího projektu. Úsporu uvádíme jen tam, kde byla změřená. Jinde popisujeme mechanismus, ne číslo.

Je pro lidi, kteří tato CLI používají denně, s předplatným i přes API, a chtějí vědět, které návyky opravdu mění účet.

## Struktura repozitáře

```
site/                     statická aplikace, beze změny se kopíruje na aihitch.cz/tools/cheaper-cli/
  index.html, assets/     rozhraní (čistý JavaScript bez frameworku) a sestavené styly
  *.md, tips/             průvodci a jedna karta v Markdownu na každý tip (tips/ se generuje)
  research/               findings.json (generuje se), zdroje, měření, surová data a měřicí skript
src/styles.css            zdroj stylů (Tailwind CSS 3.4 s tokeny ve stylu shadcn/ui)
scripts/build_findings.py databáze tipů: generuje research/findings.json a tips/*.md
scripts/check.mjs         kontroly: schéma tipů, odkazy v Markdownu, dlouhá pomlčka v češtině, osobní údaje
```

## Spuštění na vlastním počítači

Aplikace načítá Markdown a JSON přes `fetch`, potřebuje proto lokální webový server. Otevření `index.html` přímo z disku nefunguje. Stačí jedno z těchto, bez globální instalace:

```bash
python3 -m http.server 8080 --directory site
# nebo
npx serve site
```

Pak otevřete http://localhost:8080.

## Přegenerování tipů a stylů

Potřebujete Node.js 20+ a Python 3.10+.

```bash
npm ci
npm run build                     # src/styles.css -> site/assets/app.css
python3 scripts/build_findings.py # tipy -> site/research/findings.json a site/tips/*.md
node scripts/check.mjs            # kontroly repozitáře
```

Jediným zdrojem tipů je `scripts/build_findings.py`. Soubory `site/tips/*.md` a `site/research/findings.json` ručně neupravujte. CI spouští stejné kroky a selže, pokud se vygenerované soubory liší od commitu.

## Jak přispět

Nové tipy a opravy jsou vítané. Každý tip potřebuje primární zdroj a lokální ověření přímo v CLI, viz [CONTRIBUTING.md](CONTRIBUTING.md). Bezpečnostní problémy: [SECURITY.md](SECURITY.md).

## Licence

- Kód (`site/assets/app.js`, `src/`, `scripts/`, soubory `.py` a `.sh` v `site/research/`, konfigurace): [MIT](LICENSE).
- Obsah (průvodci, tipy, knihovna promptů, výzkumné poznámky, data z měření): [CC BY 4.0](LICENSE-CONTENT). Můžete ho volně použít, uveďte „Cheaper CLI Sessions by AI HITCH“ s odkazem na https://aihitch.cz/tools/cheaper-cli/.
- Obrázky v `site/assets/images/`, obrázky v `docs/` a název AI HITCH: všechna práva vyhrazena. Jsou tu jen proto, aby web fungoval lokálně, jinde je nepoužívejte.

Tlačítko se soundtrackem jen odkazuje na skladbu na YouTube, repozitář žádnou nahrávku neobsahuje.

## Nezávislost

Jde o nezávislý projekt AI HITCH bez vazby na společnosti Anthropic, OpenAI, Mistral AI nebo Google, které ho nepodporují ani nesponzorují. Claude, Claude Code, Codex, Mistral Vibe, Gemini a Antigravity jsou ochranné známky svých vlastníků.
