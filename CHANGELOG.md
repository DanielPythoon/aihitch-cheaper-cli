# Changelog

## 2026-12-29, v2.2.0

- Five new tools: Grok Build, DeepSeek (API in the terminal), GitHub Copilot CLI, Gemini CLI and OpenCode. 225 tips, 170 `VERIFIED`, 55 `REPORTED`.
- Antigravity, Grok Build and DeepSeek: 42 cards (23 from official documentation, 19 from users), all `REPORTED`.
- Copilot CLI 1.0.129 (9 cards) and OpenCode 2.7.0 (9 cards): official documentation plus a local check of help, settings and config loading, without a model run. `VERIFIED`.
- Gemini CLI (8 cards): checked against the documentation bundled with 0.59.0 and `--help`, `VERIFIED`. Since 18 June 2026 it no longer serves individual plans.
- Cursor CLI is now part of Grok Build, so it has no separate entry; one card covers moving from it.
- New tool overview above the library (install, billing, where usage shows) and a tool selector instead of buttons. The list of tools lives in `site/research/tools.json`.
- New filter situation: tips from users, with links to the reports.
- Dependabot is switched off; dependencies and actions are updated by hand.

## 2026-12-27, v2.1.0

- Holiday 2026 usage limits at the top of both field guides and Start here (valid until 3 January 2027).
- Guides refreshed: current versions, models and prices with an "as of" date.
- One new card (Mistral Vibe weekly limit) and six updated cards for recent changes. 156 tips, 144 `VERIFIED`, 12 `REPORTED`.

## 2026-12-27, v2.0.0

- All 155 cards were fact-checked a second time, independently. 39 did not hold up and were fixed, among them a git hook and a test filter that hid failures, a command that could not run and settings whose side effects were not stated. Three more cards are now `REPORTED` (143 `VERIFIED`, 12 `REPORTED`), and two savings figures not supported by the raw data were replaced by token counts. Checked against documentation and source, without model runs.
- Repository: refreshed screenshots and social preview image, quick start in both READMEs, Mistral Vibe in contributing notes and issue templates, `CITATION.cff`.

- New library intro: a larger two-line headline and an interactive context window illustration (whole repo against targeted search): made-up files with bars and one fill meter. It shows no numbers and is labelled as an illustration.
- Motion: sections rise once on scroll, rows glide when filters change, buttons confirm copying. Transform and opacity only, content is never hidden while waiting, and `prefers-reduced-motion` turns all of it off.
- Fixed in the reader: list numbers and bullets are back, and the contents list marks the section you jumped to. The page no longer jumps while the "Start here" block loads.
- The older cards were checked again against official documentation, changelogs and local CLI help on 2026-12-27. 84 of 85 got the new date; `codex-reading-skeleton` keeps its old one. Fixed: the Codex subagent cap key, the autocompact description, the wording of one study, three broken contradiction lists, subagent model precedence in Claude Code, the Antigravity `/compact` argument and subagent model tiers, an unsupported Codex service tier and a `jq` filter that failed.
- Card snippets were tested without model calls: TOML against Codex strict config and Vibe, JSON, shell syntax, hook scripts, git commands and CLI flags.
- Text links in the reader have 44 px touch targets on desktop too.
- The counter now shows cards added in 2.0 (computed from data) instead of every card of new origin.
- Czech interface: version notes, categories, evidence, risk and savings type are translated.
- All 155 tip cards are available in Czech (detail, list and search). Code blocks, commands and source titles are shared with the English cards; `scripts/check.mjs` fails when a translation is missing or the code blocks differ.
- New social preview image in the section palette.
- Redesign of the library in a Mistral-inspired palette, light and dark. No external fonts or scripts, no new CSP needs.
- Search matches all words in any order and also reads the problem and the steps; matches are highlighted.
- Tool toggles (Antigravity under "More"), filters for impact and situation, sorting, a "Start here" block, copy command and copy link in the list, and a check date with a 90 day warning. New URL parameters: `impact`, `situation`, `sort`; `view`, `lang`, `doc`, `q`, `tool`, `category` and `evidence` work as before.
- Mistral Vibe added as a tool: 29 cards. New cards for Claude Code (12), Codex CLI (8) and across tools (4). The library has 155 cards.
- New "Start here" guides (CS and EN): first five steps, comparison table, recipes and rule files.
- Fixed: subagent concurrency default, effort and cache notes for newer models, deprecated Codex `-c` usage, and the `[profiles.local]` snippet that current Codex refuses.
- Merged three duplicate cards; old links redirect.
- No new savings measurements.

## 2026-12-14, v1.1.3

- SEO: removed the `hreflang` alternates (cs, en, x-default). They pointed to `?lang=` URLs that serve the same HTML as the canonical page, so they marked duplicates.
- SEO: the page now has a single `<h1>`. The title in the `<noscript>` fallback is a paragraph with the same look.

## 2026-12-06, v1.1.2

- Corrected four tips after the Claude Code 2.1.334 release and the current docs (read on 2026-12-06: [model-config](https://code.claude.com/docs/en/model-config), [prompt-caching](https://code.claude.com/docs/en/prompt-caching)).
- `cc-context-cap-1m`: current 1M models auto-compact near 400K by default; about 967K applies only after `/autocompact 1M`.
- `cc-cache-stable-prefix` and `cc-reasoning-low-simple`: changing effort no longer invalidates the cache on Fable 5.1 and later, Opus 5.5, Sonnet 5.5, and Haiku 5.5 with an API key or a Claude subscription (since v2.1.260). Other models, Bedrock, Google Cloud, a Claude apps gateway and HIPAA configurations behave as before.
- `cc-routing-explore-haiku`: added that Haiku 5.5 costs more per token above a 100K prompt. The benchmark itself is unchanged.
- Field guides (EN and CS) updated to match.

## 2026-12-05, v1.1.1

- Fixed: the library (431 px) and the document reader (426 px) were wider than a 320 or 390 px screen because long strings did not wrap.
- Fixed: the menu button was squeezed on a 320 px screen.
- The hub links to the T3 Code page on aihitch.cz (Czech or English by interface language).

## 2026-11-30, v1.1.0

- 22 new tips from a deep-corner audit (105 in total: 53 Claude Code, 26 Codex CLI, 15 Antigravity CLI, 11 cross-tool; 95 `VERIFIED`, 10 `REPORTED`). Sources: Claude Code settings, environment-variable, tools and CLI references (2.1.332), Codex source code at `rust-v0.166.0`, the Antigravity CLI 1.5.20 changelog and hook reference, and git documentation (2.54.0).
- Highlights: `bashOutputMaxChars` keeps long successful output in a file, failing output is cut to a 10,000-character excerpt, Codex `tool_output_token_limit` and `[goals] max_goal_token_budget`, single-agent Orchestrator in agy, a `PreInvocation` invocation cap, and git `log -S`, `diff --stat`, `range-diff` and sparse checkout for agents.
- Field guides (EN and CS) have a new section with a copy-paste starter; `research/sources.md` lists the new sources and the claims that were checked and dropped.
- Added a pre-push gate (`.githooks/pre-push`): repository checks, noreply-only authors, history scan for secrets and local paths, optional gitleaks, and generated files in sync. Enable with `git config core.hooksPath .githooks`.

## 2026-11-30, first public release

- Split out of the aihitch.cz website repository with a fresh history. The live site at https://aihitch.cz/tools/cheaper-cli/ is built from `site/` in this repository.
- 83 tips: 47 Claude Code, 21 Codex CLI, 9 Antigravity CLI, 6 cross-tool.
- Fixed: links whose label is a code span (for example ``[`cc-context-audit`](tips/cc-context-audit.md)`` in the field guides) rendered as `TOKEN0`; nested placeholders are now resolved.
- Tip cards use `**Label**: text` instead of an em dash; the renderer accepts both.
- The measurement harness and raw data now sit next to `site/research/measurements.md`, so its links resolve on the web and on GitHub. File paths in the Codex event sample are replaced with `<workdir>`.
- `scripts/build_findings.py` writes to `site/` (or `--out <dir>`); `npm run build` writes `site/assets/app.css`.
- Field guides (EN and CS) now list all 83 tips, including the 30 cards added on 2026-11-29, and have an Antigravity CLI section. Their intro states both verification dates and versions.
- `research/sources.md` lists the 22 sources behind the 2026-11-29 cards; the changelog watchlist covers Antigravity CLI and uses repository paths.
- Fixed: the hero subtitle ran into the image band at the column edge on wide screens.
- Added an “Open source on GitHub” link next to “Explore the tips” on the start page (CS and EN).
- Fixed: the header overflowed by 25 px on 320 px screens; CS/EN buttons, the logo link and breadcrumb links now have 44 px touch targets.
- Images in `site/assets/images/`, `docs/screenshot.jpg` and the AI HITCH name are all rights reserved; CC BY 4.0 covers the written content only.
- Added README (EN, CS), CONTRIBUTING, SECURITY, MIT license for code, CC BY 4.0 for content, issue and pull request templates, Dependabot, a CI check and a weekly external link check.
