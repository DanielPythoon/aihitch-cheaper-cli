# Changelog

## 2026-11-30, first public release

- Split out of the aihitch.cz website repository with a fresh history. The live site at https://aihitch.cz/tools/cheaper-cli/ is built from `site/` in this repository.
- 83 tips: 47 Claude Code, 21 Codex CLI, 9 Antigravity CLI, 6 cross-tool.
- Fixed: links whose label is a code span (for example ``[`cc-context-audit`](tips/cc-context-audit.md)`` in the field guides) rendered as `TOKEN0`; nested placeholders are now resolved.
- Tip cards use `**Label**: text` instead of an em dash; the renderer accepts both.
- The measurement harness and raw data now sit next to `site/research/measurements.md`, so its links resolve on the web and on GitHub. File paths in the Codex event sample are replaced with `<workdir>`.
- `scripts/build_findings.py` writes to `site/` (or `--out <dir>`); `npm run build` writes `site/assets/app.css`.
- Added README, CONTRIBUTING, SECURITY, MIT license for code, CC BY 4.0 for content, and a CI check.
