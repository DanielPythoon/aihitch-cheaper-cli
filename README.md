# Cheaper CLI Sessions · HUMAN → SYSTEM

A field guide for spending fewer tokens in AI coding CLIs without losing quality: **Claude Code**, **OpenAI Codex CLI**, **Mistral Vibe**, **Antigravity CLI**, **Grok Build**, **DeepSeek** (API in the terminal), **GitHub Copilot CLI**, **Gemini CLI** and **OpenCode**.

[![check](https://github.com/DanielPythoon/aihitch-cheaper-cli/actions/workflows/check.yml/badge.svg)](https://github.com/DanielPythoon/aihitch-cheaper-cli/actions/workflows/check.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CONTENT)

**Live:** https://aihitch.cz/tools/cheaper-cli/ · **Česky:** [README.cs.md](README.cs.md)

![Cheaper CLI Sessions library: filterable tip cards](docs/screenshot.jpg)

## Start in three minutes

1. Open the [library](https://aihitch.cz/tools/cheaper-cli/?view=library&lang=en) and pick your CLI.
2. Sort by impact and take one tip that matches what you do today.
3. Apply it, run the check written on the card, and keep it only if the result stays as good.

One habit for each CLI to try first:

| CLI | Habit | Card |
|---|---|---|
| Claude Code | `/clear` between unrelated tasks | [cc-context-clear-unrelated](site/tips/cc-context-clear-unrelated.md) |
| Codex CLI | Low effort for routine work | [codex-reasoning-effort](site/tips/codex-reasoning-effort.md) |
| Mistral Vibe | Add model prices, or `--max-price` guards nothing | [vibe-budget-price-limit-needs-prices](site/tips/vibe-budget-price-limit-needs-prices.md) |
| Antigravity CLI and others | All cards, filtered by tool | [library](https://aihitch.cz/tools/cheaper-cli/?view=library&lang=en) |

## What it is

- **225 tips** in a filterable library: 63 for Claude Code, 33 for Codex CLI, 30 for Mistral Vibe, 24 for Antigravity CLI, 18 for Grok Build, 16 for DeepSeek, 9 for Copilot CLI, 9 for OpenCode, 8 for Gemini CLI and 15 that apply across tools, including git techniques that work with every CLI.
- [Start here](site/START_HERE_EN.md): first five steps, a comparison table, recipes and ready-made rule files.
- Every tip records what it fixes, why it works, how to apply and verify it, what it costs you, its risk, the tool versions and billing modes it was checked on, and its sources. 170 tips are marked `VERIFIED`, 55 `REPORTED`. 19 tips come from users (issues, forums, Hacker News, blogs) and are filtered by the situation "Tips from users".
- Long-form field guides in [English](site/FIELD_GUIDE_EN.md) and [Czech](site/FIELD_GUIDE_CS.md) for Claude Code, Codex CLI and Antigravity CLI (Mistral Vibe is covered in Start here and the library), a [prompt library](site/PROMPT_LIBRARY.md) and a [changelog watchlist](site/CHANGELOG_WATCH.md).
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
- Content (guides, tips, prompt library, research notes, measurement data): [CC BY 4.0](LICENSE-CONTENT). Reuse it freely, credit “Cheaper CLI Sessions by AI HITCH” with a link to https://aihitch.cz/tools/cheaper-cli/.
- Images in `site/assets/images/`, the images in `docs/` and the AI HITCH name: all rights reserved. They are here so the site runs locally; do not reuse them elsewhere.

The soundtrack button links to a track on YouTube; no audio is included in this repository.

## Independence

This is an independent project by AI HITCH. It is not affiliated with, endorsed by or sponsored by Anthropic, OpenAI, Mistral AI or Google. Claude, Claude Code, Codex, Mistral Vibe, Gemini and Antigravity are trademarks of their respective owners.
