# Začni tady: Claude Code, Codex a Mistral Vibe

> **Sváteční limity (platí do 3. ledna 2027, 16:00 PT, tedy 4. ledna 01:00 našeho času)**
> - **Claude, předplatné:** od 21. prosince 2026 se spotřeba počítá do pětihodinových i týdenních limitů jen z poloviny. Tarify Pro, Max, Ultra, Team a Enterprise s licencí na místo, na webu, v aplikacích i v Claude Code. Účet nebo organizace musely vzniknout před 21. prosincem 2026, 10:00 PT. Nic se nezapíná.
> - **Nevztahuje se na:** API, kredity za usage, Bedrock, Claude Platform on AWS, Google Cloud, Microsoft Foundry, tarif Free a některé typy Enterprise.
> - **API a turny:** pro API jsme žádnou sváteční akci nenašli. `--max-turns` a `--max-budget-usd` fungují jen v režimu `-p` a samy od sebe limit nenastavují; rozpočet se může o něco překročit.
> - **Codex, Mistral Vibe, Antigravity:** k 27. prosinci 2026 jsme oficiální sváteční nabídku nenašli.
>
> Zdroj: [Holiday 2026 usage promotion](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion), ověřeno 27. prosince 2026. Po 4. lednu tento box neplatí.

Pět kroků pro každé CLI, stejná páka ve všech třech, čtyři recepty a hotová pravidla ke zkopírování. Úspory jsme pro tyto kroky neměřili, pořadí je náš odhad dopadu. Přepínače, výchozí hodnoty, názvy modelů a ceny na této stránce platí k 27. prosinci 2026.

## Prvních pět kroků

### Claude Code

1. Mezi nesouvisejícími úkoly `/clear`. ([`cc-context-clear-unrelated`](tips/cc-context-clear-unrelated.md))
2. Sonnet na lehké, jasně ohraničené úlohy, Opus na složitou vícekrokovou práci. ([`cc-routing-sonnet-default`](tips/cc-routing-sonnet-default.md))
3. Effort podle úlohy. ([`cc-reasoning-low-simple`](tips/cc-reasoning-low-simple.md))
4. Vypni zanořené subagenty. ([`cc-delegation-spawn-depth`](tips/cc-delegation-spawn-depth.md))
5. Sbal málo používané skilly. ([`cc-instructions-skill-overrides`](tips/cc-instructions-skill-overrides.md))

### Codex

1. Změř, co posíláš, přes `codex debug prompt-input`. ([`codex-measure-prompt-input`](tips/codex-measure-prompt-input.md))
2. Nízký effort na rutinu. ([`codex-reasoning-effort`](tips/codex-reasoning-effort.md))
3. Kompakci pusť po odpovědi. ([`codex-context-post-turn-compact`](tips/codex-context-post-turn-compact.md))
4. Vypni nebo zastropuj multi-agent. ([`codex-delegation-disable-agents`](tips/codex-delegation-disable-agents.md))
5. Na lokální práci vypni hledání na webu. ([`codex-tools-web-search-disabled`](tips/codex-tools-web-search-disabled.md))

### Mistral Vibe

1. Doplň ceny, jinak `--max-price` nehlídá. ([`vibe-budget-price-limit-needs-prices`](tips/vibe-budget-price-limit-needs-prices.md))
2. Úroveň uvažování podle úlohy. ([`vibe-reasoning-thinking-level`](tips/vibe-reasoning-thinking-level.md))
3. Sniž limit subagentů z 32 na 3. ([`vibe-delegation-cap-subagents`](tips/vibe-delegation-cap-subagents.md))
4. `/context`, pak `/compact` nebo `/clear`. ([`vibe-context-inspect-clear`](tips/vibe-context-inspect-clear.md))
5. Ověř, kdo platí běhy `vibe -p`. ([`vibe-billing-headless-api-key`](tips/vibe-billing-headless-api-key.md))

## Jak udělat totéž ve všech třech

| Co | Claude Code | Codex | Mistral Vibe |
|---|---|---|---|
| Soubor s pravidly | `CLAUDE.md` | `AGENTS.md` | `AGENTS.md` |
| Co plní kontext | `/context` | `codex debug prompt-input` | `/context` |
| Úroveň uvažování | `/effort`, `--effort` | `model_reasoning_effort`, 0.180+ `--effort` | `/thinking`, `--thinking` |
| Model jen na jeden běh | `--model` | `--model` | `--model` |
| Zhuštění a nový úkol | `/compact`, `/clear` | `/compact`, `/clear` | `/compact`, `/clear` |
| Strop subagentů | `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` | `[agents] max_concurrent_threads_per_session` | `max_concurrent_subagents` |
| Neinteraktivní běh | `claude -p` | `codex exec` | `vibe -p` |
| Strop ceny běhu | `--max-budget-usd` (jen v režimu -p) | přepínač jsme v Codexu 0.180 nenašli | `--max-price` (jen u modelů s cenou) |
| Záznam spotřeby | `--output-format json` | `codex exec --json` | `--output-dir` |

## Recepty

### Dlouhá session

- Po každé fázi `/compact` a napiš, co musí zůstat.
- Rozhodnutí zapisuj do `HANDOFF.md` ([`cross-handoff-file`](tips/cross-handoff-file.md)).
- Nový úkol začni `/clear`.
- Ve Vibe nastav práh u modelu ([`vibe-context-compact-threshold`](tips/vibe-context-compact-threshold.md)), v Codexu [`codex-context-post-turn-compact`](tips/codex-context-post-turn-compact.md).

### Dlouhý log z buildu

- Výstup přesměruj do souboru: `npm run build > build.log 2>&1; echo $?`.
- Čti jen chyby a konec: `grep -n -i error build.log | head` a `tail -n 40 build.log`.
- Nástrojový výstup zastropuj: [`cc-tools-bash-inline-cap`](tips/cc-tools-bash-inline-cap.md), [`codex-tools-output-token-limit`](tips/codex-tools-output-token-limit.md).

### Velké repo

- Nejdřív `rg` a `git log -S`, pak jen nalezené rozsahy ([`cc-reading-targeted`](tips/cc-reading-targeted.md), [`codex-reading-skeleton`](tips/codex-reading-skeleton.md)).
- Pravidla rozděl po složkách ([`vibe-instructions-per-folder-agents`](tips/vibe-instructions-per-folder-agents.md), [`cc-instructions-path-rules`](tips/cc-instructions-path-rules.md)).
- Cizí instrukce vyřaď ([`cc-instructions-exclude-claude-md`](tips/cc-instructions-exclude-claude-md.md)).

### CI

- Claude Code: `claude -p` s `--max-turns` a `--max-budget-usd`.
- Codex: `codex exec --ephemeral`, effort nastav výslovně; strop ceny hlídej mimo CLI.
- Vibe: [`vibe-budget-ci-limits`](tips/vibe-budget-ci-limits.md), `--trust` pro vlastní repo, ceny u modelů.
- Zkontroluj, který klíč běh platí ([`cross-billing-check-auth`](tips/cross-billing-check-auth.md)).

## Hotová pravidla

Společné jádro je ve všech třech stejné. Konfiguraci Vibe jsme ve verzi 3.2.9 zkontrolovali v přísném režimu bez volání modelu. Ceny před použitím ověř.

### Claude Code: `CLAUDE.md`

```markdown
# CLAUDE.md

## Spend less, stay correct
- One task per session. Write state to HANDOFF.md before /clear.
- Search first (rg, git log -S, git diff --stat), then read only the matching ranges.
- Send long command output to a file; read the exit code, errors and the tail.
- Do not read generated, vendored or lock files unless the task needs them.
- Delegate only independent read-only questions, at most 3, one level deep.
- Ask subagents for paths, line numbers and a conclusion, not file dumps.
- Do not switch model or reasoning level in the middle of a phase.
- Before saying done: run the project checks and report what was not verified.

## Claude Code
- Use Sonnet for light, well-scoped tasks; use Opus for complex multi-step work, design and hard diagnosis.
- After a finished phase use /compact with what must survive.
```

### Codex: `AGENTS.md`

```markdown
# AGENTS.md

## Spend less, stay correct
- One task per session. Write state to HANDOFF.md before /clear.
- Search first (rg, git log -S, git diff --stat), then read only the matching ranges.
- Send long command output to a file; read the exit code, errors and the tail.
- Do not read generated, vendored or lock files unless the task needs them.
- Delegate only independent read-only questions, at most 3, one level deep.
- Ask subagents for paths, line numbers and a conclusion, not file dumps.
- Do not switch model or reasoning level in the middle of a phase.
- Before saying done: run the project checks and report what was not verified.

## Codex
- Check what a change adds to the prompt with: codex debug prompt-input
- Raise reasoning effort only for diagnosis and design.
```

### Mistral Vibe: `AGENTS.md`

```markdown
# AGENTS.md

## Spend less, stay correct
- One task per session. Write state to HANDOFF.md before /clear.
- Search first (rg, git log -S, git diff --stat), then read only the matching ranges.
- Send long command output to a file; read the exit code, errors and the tail.
- Do not read generated, vendored or lock files unless the task needs them.
- Delegate only independent read-only questions, at most 3, one level deep.
- Ask subagents for paths, line numbers and a conclusion, not file dumps.
- Do not switch model or reasoning level in the middle of a phase.
- Before saying done: run the project checks and report what was not verified.

## Mistral Vibe
- Search with rg through the shell; there is no grep tool.
- Check /context before a long phase; use /compact between phases.
```

### Mistral Vibe: `config.toml`

```toml
# ~/.vibe/config.toml
max_subagents = 3
max_concurrent_subagents = 3
enable_connectors = false
output_limit_retries = 1

[session_logging]
generate_titles = false

# Prices and threshold of the model you use; check the current price list.
[[models]]
alias = "mistral-large-4-0"
input_price = 0.7
output_price = 2.1
cached_input_price = 0.07
auto_compact_threshold = 150000
```
