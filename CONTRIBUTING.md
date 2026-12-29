# Contributing · Jak přispět

[Česky níže](#česky)

<!-- lang:en -->

Thanks for helping keep this guide accurate. CLI flags, defaults and pricing change often, so a correction to an existing tip is as valuable as a new one.

## Ground rules

1. **Two layers of evidence.** A tip needs (a) a **primary source** (tier `A`: official docs, official changelog or release notes, the tool's own repository) and (b) a **local check** against the CLI itself: `--help`, `/help`, a config reference, or a short run. Community posts and papers are tier `B` and can support a tip, not carry it alone.
2. **State the version and the billing mode.** Write which CLI version you checked (`claude --version`, `codex --version`, `vibe --version`, `agy --version`) and whether the tip applies to API, subscription or enterprise billing.
3. **Name the trade-off.** Every saving costs something: quality, latency, convenience or risk. If you cannot name the cost, the tip is not ready.
4. **No numbers without a measurement.** Do not write “saves 40 %” unless there is a reproducible measurement in `site/research/`. Otherwise describe the mechanism and leave `savings_type` as `unquantified`.
5. **Write it so a stranger can verify it.** Include a copy-paste command and a concrete way to confirm it worked.

## Proposing a tip

The simplest route: open an issue with the template below. If you want to send a pull request, add a `tip(...)` entry to `TIPS` in [`scripts/build_findings.py`](scripts/build_findings.py), add any new source to `SOURCES`, then run:

```bash
python3 scripts/build_findings.py
node scripts/check.mjs
```

Commit the regenerated `site/research/findings.json` and `site/tips/*.md` together with the script change.

### Tip template

```python
tip(
    "cc-category-short-name",         # id: <tool prefix cc|codex|vibe|agy|grok|deepseek|copilot|gemini|opencode|cross>-<category>-<name>
    "claude-code",                    # tool: an id from site/research/tools.json
    "context-hygiene",                # category, reuse an existing one if possible
    "Short English title", "Krátký český název",
    "One-sentence English summary.",
    "Jednověté shrnutí česky.",
    "What it fixes: the costly behaviour you see today.",
    "Why it works: the mechanism, with the exact flag or setting.",
    ["Step 1.", "Step 2."],           # how to apply it
    "claude --example-flag",          # copy-paste snippet
    "How to verify it worked, e.g. compare /usage before and after.",
    ("cc_costs",),                    # keys into SOURCES, at least one tier A
    versions=">=2.1.300; verified on 2.1.332",
    accessed="2026-11-29",            # date you read the sources
    billing=("api", "subscription"),
    tradeoffs=("What it costs you.",),
    risk="low",                       # low | medium | high
    evidence="VERIFIED",              # VERIFIED | REPORTED | UNVERIFIED
),
```

Look at existing tips in the same file for optional fields (`anti_pattern`, `contradictions`, `measurement_id`, measured `before`/`after` values).

### Language

Titles and one-liners come in English and Czech. If you do not speak Czech, leave the Czech fields in English and say so in the pull request; a maintainer will translate. Czech text must not use the em dash (—), CI checks this.

## Checks

Maintainers enable the pre-push gate once per clone with `git config core.hooksPath .githooks`. It blocks a push if the repository checks fail, a commit author is not a GitHub noreply address, the history contains a secret or local path, or generated files are out of date.

CI rebuilds the stylesheet and the tip files, fails if they differ from the commit, and runs `node scripts/check.mjs` (findings schema, relative Markdown links, no em dash in Czech text, no personal data or secrets). Run the same locally before opening a pull request.

---

<!-- lang:cs -->

## Česky

Díky, že pomáháte udržet průvodce přesný. Volby CLI, výchozí nastavení i ceny se často mění, oprava existujícího tipu má proto stejnou cenu jako nový tip.

### Pravidla

1. **Dvě vrstvy ověření.** Tip potřebuje (a) **primární zdroj** (tier `A`: oficiální dokumentace, oficiální changelog nebo release notes, repozitář nástroje) a (b) **lokální ověření** přímo v CLI: `--help`, `/help`, referenci konfigurace nebo krátký běh. Komunitní příspěvky a odborné články jsou tier `B`. Tip mohou podpořit, ale samy ho neunesou.
2. **Uveďte verzi a tarif.** Napište, kterou verzi CLI jste ověřili (`claude --version`, `codex --version`, `vibe --version`, `agy --version`), a jestli tip platí pro API, předplatné nebo enterprise.
3. **Pojmenujte kompromis.** Každá úspora něco stojí: kvalitu, čas, pohodlí nebo riziko. Když cenu neumíte pojmenovat, tip ještě není hotový.
4. **Žádná čísla bez měření.** Nepište „ušetří 40 %“, pokud k tomu v `site/research/` není zopakovatelné měření. Jinak popište mechanismus a `savings_type` nechte `unquantified`.
5. **Pište tak, aby to ověřil i cizí člověk.** Přidejte příkaz ke zkopírování a konkrétní způsob, jak poznat, že to funguje.

### Jak navrhnout tip

Nejjednodušší je založit issue podle šablony výše. Pokud posíláte pull request, přidejte záznam `tip(...)` do `TIPS` v [`scripts/build_findings.py`](scripts/build_findings.py), nový zdroj do `SOURCES` a spusťte:

```bash
python3 scripts/build_findings.py
node scripts/check.mjs
```

Přegenerované `site/research/findings.json` a `site/tips/*.md` commitněte spolu se změnou skriptu.

### Jazyk

Názvy a shrnutí jsou anglicky i česky. Pokud česky neumíte, nechte české pole v angličtině a napište to do pull requestu, přeložíme ho. V českém textu se nepoužívá dlouhá pomlčka (znak U+2014), CI to kontroluje.

### Kontroly

Správci si v každém klonu jednou zapnou kontrolu před pushem: `git config core.hooksPath .githooks`. Push zastaví, když neprojdou kontroly repozitáře, autor commitu nemá noreply adresu GitHubu, historie obsahuje tajný údaj nebo lokální cestu, nebo vygenerované soubory nejsou aktuální.

CI přegeneruje styly i soubory tipů, selže při rozdílu proti commitu a spustí `node scripts/check.mjs` (schéma `findings.json`, relativní odkazy v Markdownu, dlouhá pomlčka v češtině, osobní údaje a tajné klíče). Totéž spusťte lokálně před pull requestem.
