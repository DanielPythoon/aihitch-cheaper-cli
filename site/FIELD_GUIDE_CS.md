# Levnější CLI session: měřený field guide pro Claude Code, Codex a Antigravity CLI

> **Sváteční limity (platí do 3. ledna 2027, 16:00 PT, tedy 4. ledna 01:00 našeho času)**
> - **Claude, předplatné:** od 21. prosince 2026 se spotřeba počítá do pětihodinových i týdenních limitů jen z poloviny. Tarify Pro, Max, Ultra, Team a Enterprise s licencí na místo, na webu, v aplikacích i v Claude Code. Účet nebo organizace musely vzniknout před 21. prosincem 2026, 10:00 PT. Nic se nezapíná.
> - **Nevztahuje se na:** API, kredity za usage, Bedrock, Claude Platform on AWS, Google Cloud, Microsoft Foundry, tarif Free a některé typy Enterprise.
> - **API a turny:** pro API jsme žádnou sváteční akci nenašli. `--max-turns` a `--max-budget-usd` fungují jen v režimu `-p` a samy od sebe limit nenastavují; rozpočet se může o něco překročit.
> - **Codex, Mistral Vibe, Antigravity:** k 27. prosinci 2026 jsme oficiální sváteční nabídku nenašli.
>
> Zdroj: [Holiday 2026 usage promotion](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion), ověřeno 27. prosince 2026. Po 4. lednu tento box neplatí.

> Nové: [Začni tady](START_HERE_CS.md) s Mistral Vibe, srovnávací tabulkou, recepty a hotovými pravidly. Knihovna má 156 karet, doplnění z 27. prosince 2026.

Poprvé ověřeno 21. srpna 2026 na Claude Code 2.1.238 a Codex CLI 0.149.0. Doplněno 29. listopadu 2026 o karty ověřené na Claude Code 2.1.332, Codex CLI 0.166.0 až 0.172.0 a Antigravity CLI 1.5.18. Znovu doplněno 30. listopadu 2026 o 22 karet z hlubokých zákoutí, ověřených na Claude Code 2.1.332, Codex CLI 0.166.0 (zdrojový kód), Antigravity CLI 1.5.20 a gitu 2.54.0. Karty jsme znovu fakticky zkontrolovali 27. prosince 2026 (jedna, `codex-reading-skeleton`, si nechává datum 21. srpna). Verze, výchozí hodnoty, ceny a názvy modelů v tomto průvodci platí k 27. prosinci 2026, pokud není uvedeno jiné datum. Každá karta uvádí vlastní datum ověření a verze. Každý tip má stejné ID jako anglická verze, evidence tier, datum, verzí omezenou platnost, trade-off a kontrolní krok v adresáři [`tips/`](tips/).

## Kde se cena skutečně bere

Coding-agent session nezdraží jeden obří prompt. Zdražuje po vrstvách: system instructions, CLAUDE.md nebo AGENTS.md, historie, tool definitions, výstupy z tools, cache write, cache read a reasoning output. Subagent část contextu opakuje ve vlastním okně. Compact spotřebuje další tokeny a po nepovedeném shrnutí může agent znovu číst repo.

Proto neoptimalizuj „nejméně tokenů“ ani „nejkratší odpověď“. Optimalizuj **cenu nebo kapacitu subscription za správně dokončený a přijatý úkol**. Započítej retry, kontrolu člověkem i levný pokus, který selhal.

## Než začneš: tři různé ekonomiky

### API: každý typ tokenu má jinou cenu

Input, cache write, cache read, output a reasoning output nejsou jedna sazba. U Anthropic API má pětiminutový cache write přirážku proti běžnému inputu, hodinový write je dražší a cache read výrazně levnější. Také aktuální OpenAI modely rozlišují cached input a output. Sečíst všechny tokeny a vynásobit jednou cenou je chybné.

### Subscription: platíš za kapacitu, ne za každý turn

Claude Pro/Max i ChatGPT plány zahrnují CLI v rámci limitů. Claude může ukázat API-equivalent dollar estimate, ale to není další položka na kartě. Codex `/status` ukazuje zbývající kapacitu plánu, ne API fakturu.

Pro český kontext: Claude je v Česku oficiálně dostupný a ChatGPT uvádí Česko mezi podporovanými zeměmi. K 27. 12. 2026 uvádí claude.com/pricing Claude Pro $20 měsíčně (při roční platbě $17), Max $100 a Ultra $200; ceny se mohou v regionu lišit a daň může být zahrnuta nebo přidána v checkoutu. Kurz ČNB z 23. 12. 2026 byl 22,915 Kč/USD. Jako hrubá kotva je tedy $20 asi 458 Kč, $100 asi 2 292 Kč a $200 asi 4 583 Kč **před případnou DPH, kurzem banky a poplatkem**. Rozhoduj se podle skutečné ceny v checkoutu, ne podle této orientační konverze.

### Firma: cena modelu je jen část nákladu

Enterprise může mít smluvní sazby, cloud-provider markup, sdílené quota nebo interní chargeback. Navíc platí za review, compliance, incidenty a riziko úniku kódu. Third-party router proto není „levnější endpoint na tři řádky konfigurace“, ale bezpečnostní a právní projekt.

## Setup na deset minut

1. **Zapiš podmínky.** Verze CLI, model, effort, billing mode a commit repa. Použij [`cc-measure-usage`](tips/cc-measure-usage.md), [`codex-measure-status`](tips/codex-measure-status.md) a [`codex-measure-exec-json`](tips/codex-measure-exec-json.md).
2. **Zviditelni růst.** V Claude spusť `/context` a přidej lokální status line podle [`cc-measure-statusline`](tips/cc-measure-statusline.md). V Codexu kontroluj `/status`.
3. **Ořež tools, ne Tool Search.** Odpoj MCP servery, které úkol nepoužije. Claude Tool Search nech zapnutý; náš negativní test dopadl po jeho vypnutí násobně dráž.
4. **Model a effort vyber před dlouhou fází.** Lehká a jasně ohraničená práce nepotřebuje nejdražší model, lookup nepotřebuje max effort. Neustálé přepínání ale rozbíjí warm cache.
5. **Pročisti always-on instrukce.** Nech příkazy, hranice a neobvyklé konvence. Procedury přesuň do skills a oborová pravidla k příslušným cestám.

### Jak číst evidence

`VERIFIED` potvrzuje název, mechanismus, cestu, příkaz nebo zachovaný benchmark. Neslibuje stejné procento v jiném repu. `REPORTED` má dohledatelný původní zdroj, ale tento projekt cost outcome nezopakoval. `Benchmarked` znamená alespoň tři baseline a tři variantní běhy. `Unquantified` není mezera: mechanismus je reálný, jen pro něj neexistuje poctivé univerzální číslo.

## Claude Code: praktické karty

### Model routing a reasoning

1. [`cc-routing-explore-haiku`](tips/cc-routing-explore-haiku.md): Od verze 2.1.198 vestavěný Explore dědí model session. Projektový agent Explore může read-only hledání připnout na Haiku. V malém benchmarku se Sonnet parentem klesl medián o 11,3 %; Haiku ale může minout abstraktní nebo nekonvenčně pojmenovaný kód.
2. [`cc-routing-subagent-env`](tips/cc-routing-subagent-env.md): `CLAUDE_CODE_SUBAGENT_MODEL=haiku` je jen dočasný procesní default: model zadaný u volání nebo pole `model` v definici agenta má přednost a vestavěné Explore a Plan ho ignorují. S `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (2.1.257+) přebije všechny, proto ho před náročnou delegací unsetni.
3. [`cc-routing-subagent-effort`](tips/cc-routing-subagent-effort.md): Aktuální frontmatter agenta umí `effort: low`. Použij ho u locatoru, ne plošně u diagnostiky.
4. [`cc-routing-sonnet-default`](tips/cc-routing-sonnet-default.md): Na lehké, jasně ohraničené úlohy používej Sonnet. Oficiální průvodce náklady doporučuje Opus na většinu programování a složitou vícekrokovou práci a pravidlo „nejdřív levně“ se po opakovaných pokusech může prodražit.
5. [`cc-reasoning-low-simple`](tips/cc-reasoning-low-simple.md): Deterministický lookup nebo formátování spusť s `--effort low`. Thinking tokeny jsou output; změna effortu uprostřed session u většiny modelů zneplatní následující cache hit, u Fable 5.1 a novějších, Opus 5.5 a novějších, Sonnet 5.5 a novějších a Haiku 5.5 s API klíčem nebo předplatným ne.

### Context a cache

6. [`cc-context-clear-unrelated`](tips/cc-context-clear-unrelated.md): Před nesouvisejícím úkolem napiš krátký handoff a použij `/clear`. Compact summary s sebou předchozí téma pořád nese.
7. [`cc-context-compact-breakpoint`](tips/cc-context-compact-breakpoint.md): Compact spouštěj po dokončené fázi a explicitně zachovej soubory, test failures, rozhodnutí a next actions. Samotný compact stojí tokeny.
8. [`cc-context-rewind-branch`](tips/cc-context-rewind-branch.md): Slepou větev vrať přes `/rewind`, ne přes její shrnutí do budoucího contextu.
9. [`cc-context-btw-side-question`](tips/cc-context-btw-side-question.md): Jednorázovou vysvětlivku polož přes `/btw`; odpověď se nepřidá do hlavní historie.
10. [`cc-context-audit`](tips/cc-context-audit.md): `/context` ukáže, jestli problém tvoří historie, instrukce, soubory, nebo tools. Optimalizuj největší zbytečnou vrstvu.
11. [`cc-context-autocompact`](tips/cc-context-autocompact.md): `/autocompact` nastav vědomě a před dlouhým autonomním během udržuj handoff.
12. [`cc-context-doctor`](tips/cc-context-doctor.md): `/doctor` pomůže najít staré context items a přerostlé instrukce. Po každé změně znovu ověř chování.
13. [`cc-cache-stable-prefix`](tips/cc-cache-stable-prefix.md): Model, fast mode, tool definitions a system instructions jsou součást cache prefixu, effort u většiny modelů také, u nejnovějších ne (viz tip). Produktivní fázi drž stabilní.
14. [`cc-cache-serial-warmup`](tips/cc-cache-serial-warmup.md): Současné cold API requesty neumějí sdílet write, který ještě nezačal odpovídat. Nejdřív warm-up, potom malý nezávislý fan-out.
15. [`cc-cache-new-session-after-upgrade`](tips/cc-cache-new-session-after-upgrade.md): Obnovená session si ve výchozím stavu nechává svůj system prompt; první nová konverzace po updatu staví cache od začátku.
16. [`cc-cache-respect-ttl`](tips/cc-cache-respect-ttl.md): K 27. 12. 2026 používá subscription main session hodinový TTL, API typicky pět minut a subagenti pět minut. Související API turny dávkuj, ale review neuspěchej kvůli cache.

### Instrukce, tools a čtení repa

17. [`cc-instructions-lean-claude-md`](tips/cc-instructions-lean-claude-md.md): Oficiální cíl je pod 200 řádků. Nech to, co brání drahému znovuobjevování; ne kopii README. Dobře napsané instrukce umějí runtime snížit, takže nulový soubor není cíl.
18. [`cc-instructions-skills`](tips/cc-instructions-skills.md): Release nebo review checklist přesuň do skillu. Tělo se načte až při použití a potom v session zůstává.
19. [`cc-instructions-path-rules`](tips/cc-instructions-path-rules.md): Frontend, databázi a release pravidla scopeuj k příslušným cestám.
20. [`cc-tools-tool-search`](tips/cc-tools-tool-search.md): Tool Search nech zapnutý. Po `ENABLE_TOOL_SEARCH=false` vzrostl ve třech jednoduchých bězích medián přenosu kontextu zhruba z 20 na 46 tisíc tokenů.
21. [`cc-tools-trim-mcp`](tips/cc-tools-trim-mcp.md): Nepotřebné MCP servery odpoj. V našem tool-free testu klesl s prázdným MCP medián přenosu kontextu jen z 20 248 na 19 277 tokenů; větší rozdíl v dolarech způsobil stav cache a není to úspora.
22. [`cc-tools-code-intelligence`](tips/cc-tools-code-intelligence.md): Definition/reference přes language server umí nahradit grep-read-guess loop. U generovaného a dynamického kódu měj fallback.
23. [`cc-tools-filter-output`](tips/cc-tools-filter-output.md): Do contextu dej exit status, errors, warnings a malý tail. Plný log ulož do souboru a zachovej možnost ho dohledat.
24. [`cc-reading-targeted`](tips/cc-reading-targeted.md): Nejdřív search, potom odůvodněný file set. Náš medián ceny klesl o 37,1 % a turns na polovinu; všechny odpovědi byly správné. Context traffic přesto kvůli cache read vzrostl.
25. [`cc-reading-targeted`](tips/cc-reading-targeted.md): Sloučeno do této karty.

### Output, automatizace a delegace

26. [`cc-output-concise`](tips/cc-output-concise.md): Stručný kontrakt zlepší čitelnost, ale nemusí zmenšit session. V našem testu klesl cost median, zatímco output tokeny a turns vzrostly. Tip v této podobě neobstál čistě.
27. [`cc-workflow-headless-json`](tips/cc-workflow-headless-json.md): Pro opakované úlohy použij `claude -p --output-format json` a ulož raw data před agregací.
28. [`cc-workflow-plan-complex`](tips/cc-workflow-plan-complex.md): Plánuj migrace, architekturu a nejasné multi-file změny. Obvious one-file edit nezdvojuj plan-execute ceremonií.
29. [`cc-delegation-isolate-verbose`](tips/cc-delegation-isolate-verbose.md): Široký research izoluj a do parenta vrať cesty, line references, nejistotu a stručný závěr, ne transcript.
30. [`cc-delegation-cap-fanout`](tips/cc-delegation-cap-fanout.md): Fan-out drž malý a scope bez překryvu. Agent teams mohou podle oficiálního cost guide v plan mode spotřebovat zhruba sedminásobek běžné session.
31. [`cc-measure-usage`](tips/cc-measure-usage.md): Jeden screenshot není benchmark. Tři běhy baseline, tři varianty, medián, rozsah, cache fields a quality gate.
32. [`cc-measure-statusline`](tips/cc-measure-statusline.md): Context, cache a limity zobraz lokálně bez dalšího modelového turnu.

### Doplněno 29. listopadu 2026 (Claude Code 2.1.332)

33. [`cc-cache-exclude-dynamic`](tips/cc-cache-exclude-dynamic.md): --exclude-dynamic-system-prompt-sections přesune cwd, prostředí, cesty paměti a git status do první zprávy uživatele.
34. [`cc-cache-system-prompt-snapshot`](tips/cc-cache-system-prompt-snapshot.md): Jednorázové uložení system promptu pro konverzaci brání rozpadu cache při pokračování nebo změně příznaků.
35. [`cc-cache-subagent-ttl`](tips/cc-cache-subagent-ttl.md): Subagenti mají i na předplatném výchozí 5minutové TTL; hodinové TTL brání opakovanému studenému zápisu u delších běhů.
36. [`cc-cache-no-midsession-switch`](tips/cc-cache-no-midsession-switch.md): Každý model i rychlost mají vlastní cache. Přepnutí uprostřed práce znovu načte celou konverzaci bez cache.
37. [`cc-cache-main-ttl-1h`](tips/cc-cache-main-ttl-1h.md): Na API klíči, cloudu a usage credits vydrží cache hlavní konverzace pět minut. promptCacheTtl 1h ji udrží přes přestávky.
38. [`cc-context-background-worktree`](tips/cc-context-background-worktree.md): Dlouhé nebo souběžné úkoly spusť v izolovaných background sessions a git worktree místo zahlcení hlavního okna.
39. [`cc-context-background-spend`](tips/cc-context-background-spend.md): Idle compaction, goal check-iny, návrhy promptů, zprávy z jiných session a smyčky mohou utrácet tokeny mezi tvými prompty.
40. [`cc-context-cap-1m`](tips/cc-context-cap-1m.md): K 27. 12. 2026 je u 1M modelů výchozí okno autokompakce 400K, takže se kontext zhušťuje zhruba u 367K. Zhruba 967K platí, jen když si to sám zapneš příkazem `/autocompact 1M`.
41. [`cc-routing-opusplan`](tips/cc-routing-opusplan.md): Alias opusplan použije Opus v plan mode a Sonnet pro provedení. Drahý model dělá jen část náročnou na uvažování.
42. [`cc-reasoning-inline-ultrathink`](tips/cc-reasoning-inline-ultrathink.md): Drž nižší základní effort a hluboké uvažování vyvolej jen v jednom náročném kroku.
43. [`cc-tools-builtin-subset`](tips/cc-tools-builtin-subset.md): --tools a --disallowedTools odeberou nepotřebná schémata vestavěných nástrojů a brání zbytečným odbočkám.
44. [`cc-tools-hook-filter-tests`](tips/cc-tools-hook-filter-tests.md): Hook přepíše testovací příkaz, aby do kontextu šel jen konec výstupu. Nespoléhá na to, že si model vzpomene.
45. [`cc-tools-cli-over-mcp`](tips/cc-tools-cli-over-mcp.md): gh, aws, gcloud nebo sentry-cli nepřidávají do kontextu žádný seznam nástrojů. MCP server pro stejnou službu ano.
46. [`cc-workflow-bare-scripts`](tips/cc-workflow-bare-scripts.md): Minimální režim přeskočí hooky, LSP, synchronizaci pluginů, auto-memory, keychain i automatické načítání CLAUDE.md.
47. [`cc-workflow-max-budget`](tips/cc-workflow-max-budget.md): --max-budget-usd nastaví dolarový strop pro API volání v režimu -p a --no-session-persistence session neukládá.

## Co jsme skutečně změřili

Podrobný protokol, prompty, rozsahy a raw JSONL jsou v [`research/measurements.md`](research/measurements.md). Jde o datovaný záznam: běhy jsou z 20. srpna 2026 na Claude Code 2.1.237 a Codex CLI 0.149.0, modely i ceny se od té doby změnily.

| Experiment | Baseline | Varianta | Poctivý závěr |
|---|---:|---:|---|
| MCP surface | 20 248 tokenů | 19 277 tokenů bez MCP | Malý rozdíl v přenosu kontextu; dolarové mediány míchaly studenou a teplou cache. |
| Tool Search | 20 248 tokenů default | 45 875 tokenů vypnuto | Neobstálo: vypnutí přenos kontextu víc než zdvojnásobilo. |
| Concise answer | $0.0268 | $0.0176 | Smíšené: nižší cost, ale vyšší median outputu a turns. |
| Targeted read | $0.0286 | $0.0180 | O 37,1 % nižší cost, polovina turns, vše správně; vyšší cache traffic. |
| Haiku finder | $0.0906 Sonnet inherit | $0.0803 Haiku | O 11,3 % nižší na snadném fixture, bez chyby. |
| Codex effort | 528 output / 139 reasoning při max | 374 / 0 při low | Jen usage signál: samostatný low sample byl správně, ale devítiběhový loop neuchoval answer texty. |

Claude čísla jsou API-equivalent telemetry. Pokud benchmark běžel z Pro/Max kapacity, nejde o další skutečnou platbu. Codex běžel na subscription, proto jsme tokeny nepřeváděli na vymyšlené dolary.

Pět Claude tipů má zachovanou answer-level quality kontrolu. Codex effort comparison ji nemá: devět usage eventů přežilo, jejich odpovědi pipeline zahodila. Samostatný low sample je správný, ale nenahrazuje devět kontrolních odpovědí.

### Tipy, které neobstály / Tips that didn't hold up

- `ENABLE_TOOL_SEARCH=false` startup nezlevnil; v M1 víc než zdvojnásobil medián přenosu kontextu.
- Viditelná odpověď pod 40 slov nezmenšila spolehlivě agent loop; M2 měl více median output tokenů i turns.
- Targeted read neznamenal méně reported raw tokenů; v M3 rozhodl mix cache traffic a kratší loop.
- Pro jeden univerzální Codex auto-compact limit jsme nenašli primary ani measured oporu.
- Inline `[profiles.name]` ze seedu už není dokumentovaný aktuální formát Codex profilů.
- Devítiběhová Codex effort telemetry není plný publishable benchmark, protože pipeline neuchovala answer events.

Podmínky a raw data zůstávají v [`research/measurements.md`](research/measurements.md), aby se negativní výsledek při další revizi dal zopakovat, ne potichu zahodit.

## Anti-patterns: co nedělat

1. Vypnout Tool Search a načíst všechny definitions předem.
2. Přečíst celé `src/` dřív, než znáš target.
3. Měřit jen viditelnou finální odpověď.
4. Přepínat model nebo effort každý turn a ničit cache prefix.
5. Spustit velký cold fan-out bez warm-upu a bez aggregate telemetry.
6. Compactovat slepou větev místo rewind.
7. Po upgradu resumeovat velmi dlouhou starou session bez porovnání s handoffem.
8. Smazat všechny instrukce a nechat agenta znovu objevovat build/test příkazy.
9. Vložit generated docs do always-on CLAUDE.md nebo AGENTS.md.
10. Ocenit cache-read token stejně jako ordinary input.
11. Publikovat „optimální“ Codex compact limit bez modelu, okna a měření.
12. Použít zastaralý Codex `[profiles.fast]` snippet.
13. Nechat hodiny běžet compact-and-reread loop bez nového accepted result.
14. Poslat firemní kód přes third-party router bez security a ToS review.
15. Rotovat účty nebo obcházet limity. Tohle je optimalizace podporovaného použití, ne návod na obcházení pravidel.

## Codex CLI: plnohodnotný paralelní postup

Codex nečte Claude konfiguraci. User defaults patří do `~/.codex/config.toml`, trusted project config do `.codex/config.toml`. Od verze 0.134.0 jsou profily samostatné soubory, například `~/.codex/fast.config.toml`, a vybírají se přes `codex --profile fast`.

### Konfigurace a model routing

48. [`codex-config-path`](tips/codex-config-path.md): Codex klíče nikdy nevkládej do `~/.claude/settings.json`; použij TOML a nespoléhej na `-c key=value`, který je od 0.175 zastaralý.
49. [`codex-reasoning-effort`](tips/codex-reasoning-effort.md): V devíti usage záznamech měl low o 29,2 % nižší median outputu než max. Odpovědi se neuchovaly; správný je jen samostatný low sample. Před nasazením úsporu zopakuj s quality rubric.
50. [`codex-plan-effort`](tips/codex-plan-effort.md): `plan_mode_reasoning_effort` je aktuální samostatný klíč. Silnější plán nemusí zdražit mechanickou exekuci.
51. [`codex-profiles-v2`](tips/codex-profiles-v2.md): Vytvoř `fast`, `default` a `deep` jako tři `.config.toml` soubory. Inline tabulky ze starých článků už neplatí.
52. [`codex-model-routing`](tips/codex-model-routing.md): K 27. 12. 2026 je v rodině GPT-6 malým tierem Luna a většími Sol, Terra a Astra, každý s jinou ekonomikou. Deterministickou práci dej nejmenšímu ověřenému tieru a ceny i názvy kontroluj měsíčně.
53. [`codex-subagent-defaults`](tips/codex-subagent-defaults.md): `[agents]` umí levnější default model a reasoning effort oddělený od parenta.
54. [`codex-subagent-cap`](tips/codex-subagent-cap.md): `max_concurrent_threads_per_session` zabrání tomu, aby příliš široká delegace nekontrolovaně rozmnožila workery. 3 je už výchozí hodnota ve V2; pro přísnější omezení jdi níž.

### Context, MCP a instrukce

55. [`codex-compaction-key`](tips/codex-compaction-key.md): Správný klíč je `model_auto_compact_token_limit` a existuje i scope. Karta nechá schematickou hodnotu zakomentovanou, dokud ji neurčí vlastní měření.
56. [`codex-reading-skeleton`](tips/codex-reading-skeleton.md): Mapuj symboly a callers před full readem, ale porovnej correctness s broad-read baseline. Evidence je `REPORTED`.
57. [`codex-tools-trim-mcp`](tips/codex-tools-trim-mcp.md): Každý profil a workflow má mít jen MCP servery, které reálně použije.
58. [`codex-instructions-lean-agents`](tips/codex-instructions-lean-agents.md): AGENTS.md nech konkrétní: příkazy, hranice, konvence. Duplicity a generated inventory odstraň.
59. [`codex-instructions-byte-cap`](tips/codex-instructions-byte-cap.md): Codex skládá AGENTS.md od rootu k cwd, bližší soubor má vyšší prioritu a default combined cap je 32 KiB.
60. [`codex-context-stop-runaway`](tips/codex-context-stop-runaway.md): Issue přečtené v srpnu 2026 popisuje 5,9hodinový běh se 74 compactions. Není to incidence rate, ale je to dostatečný důvod pro stop condition.

### Měření

61. [`codex-measure-status`](tips/codex-measure-status.md): `/status` používej pro subscription capacity; nepřepočítávej ji na falešnou fakturu.
62. [`codex-measure-exec-json`](tips/codex-measure-exec-json.md): `codex exec --json` ukládá input, cached input, output a reasoning u každého dokončeného turnu.

### Doplněno 29. listopadu 2026 (Codex CLI 0.166.0 až 0.172.0)

63. [`codex-cache-fast-service-tier`](tips/codex-cache-fast-service-tier.md): Fast mode bere za rychlost víc kreditů či limitu tarifu; Standard je výchozí a levnější volba, když na čase nezáleží.
64. [`codex-workflow-oss-local`](tips/codex-workflow-oss-local.md): Offline formátování, šablony nebo citlivý refaktoring pusť přes Ollama či LM Studio s nulovou spotřebou API a kreditů.
65. [`codex-tools-lazy-mcp`](tips/codex-tools-lazy-mcp.md): Od verze Codex 0.172.0 se volitelné stdio MCP servery s uloženým seznamem nástrojů spouštějí až při prvním použití.
66. [`codex-tools-output-token-limit`](tips/codex-tools-output-token-limit.md): Sloučeno do této karty.
67. [`codex-workflow-ephemeral-clean`](tips/codex-workflow-ephemeral-clean.md): Jednorázové skripty přes codex exec spouštěj bez ukládání historie a bez načítání osobního config.toml.
68. [`codex-workflow-worktree-exec-resume`](tips/codex-workflow-worktree-exec-resume.md): Hlavní vlákno nezahltíš, když paralelní práci dáš do --worktree, revize přes codex review a navázání přes codex exec resume.

## Antigravity CLI

Antigravity CLI (`agy`) je terminálový coding agent od Googlu. Má vlastní modely, pravidla, konfiguraci MCP, subagenty i přehled spotřeby, nastavení z Claude Code ani Codexu se proto nepřenáší. Karty níže jsou ověřené 29. listopadu 2026 na `agy` 1.5.18 a v oficiální dokumentaci Antigravity, znovu zkontrolované 27. prosince 2026.

69. [`agy-context-inspect-and-compact`](tips/agy-context-inspect-and-compact.md): /context ukazuje práh autokompakce, podívej se na něj a na konci fáze spusť /compact.
70. [`agy-context-rewind-and-fork`](tips/agy-context-rewind-and-fork.md): Zastav zacyklení včas přes Esc a slepou větev vrať přes /rewind, který vrátí i změny v souborech. /fork kopíruje jen konverzaci, ne soubory.
71. [`agy-delegation-subagents-and-workflows`](tips/agy-delegation-subagents-and-workflows.md): Read-only subagenty připni na tier flash se stručným výstupem a /swarm spouštěj jen na skutečně paralelní práci.
72. [`agy-instructions-rules-budget`](tips/agy-instructions-rules-budget.md): Trvalá pravidla sdílejí rozpočet 20 000 tokenů (24 000 bajtů na soubor); postupy přesuň do .agents/skills/, které se načítají až při použití.
73. [`agy-workflow-headless-and-usage`](tips/agy-workflow-headless-and-usage.md): 5hodinové a týdenní kvóty (na Free a Plus jen týdenní) i kredity hlídej přes /usage a /credits a skriptované běhy agy -p ohranič pomocí --print-timeout a --json-schema.
74. [`agy-routing-models-by-tier`](tips/agy-routing-models-by-tier.md): Přes agy models zkontroluj dostupné modely a pro jednorázový dotaz použij /model <model> <prompt> bez přepnutí výchozího modelu.
75. [`agy-reading-at-mentions-and-plan`](tips/agy-reading-at-mentions-and-plan.md): Nasměruj agy rovnou na cílové soubory přes @cesta a nejasnosti vyřeš v --mode plan nebo /grill-me dřív, než začne přepisovat kód.
76. [`agy-reasoning-effort-budget`](tips/agy-reasoning-effort-budget.md): Pro jednorázovou práci použij --effort při startu, aby mechanické úpravy nepálily hluboký thinking budget. /effort v session uloží úroveň jako výchozí.
77. [`agy-tools-trim-mcp-and-hooks`](tips/agy-tools-trim-mcp-and-hooks.md): Nepotřebné MCP servery vypni přes agy mcp disable (platí globálně) a deterministické kontroly přesuň do .agents/hooks.json místo dalších kol agenta.

## Grok Build, DeepSeek a nové tipy pro Antigravity (28. prosince 2026)

Žádnou z těchto karet jsme nevyzkoušeli během modelu, proto mají všechny stav `REPORTED`. Karty označené „Od uživatelů“ pocházejí z issues, fór, Hacker News a blogů; ber je jako stopu a ověř je na své práci. DeepSeek tady znamená jeho API v existujících CLI: vlastní oficiální terminálové CLI pro kód jsme u DeepSeeku nenašli.

### Grok Build

- [`grok-users-api-key-billing`](tips/grok-users-api-key-billing.md): Od uživatelů: exportovaný klíč může přesunout práci z předplatného na sazby API.
- [`grok-users-secrets-isolation`](tips/grok-users-secrets-isolation.md): Od uživatelů: o verzi 0.2.93 se psalo, že nahrávala celé git repozitáře včetně historie.
- [`grok-users-weekly-pool`](tips/grok-users-weekly-pool.md): Od uživatelů: zkušenosti s týdenním limitem se hodně liší.
- [`grok-users-price-band-compaction`](tips/grok-users-price-band-compaction.md): Od uživatelů: jeden projekt zastropoval kontext Groku u 190 tisíc, když session narostly přes 400 tisíc.
- [`grok-users-commit-before-rewind`](tips/grok-users-commit-before-rewind.md): Od uživatelů: jeden návod varuje, že /rewind zahodí necommitnuté úpravy.
- [`grok-users-hooks-fail-closed`](tips/grok-users-hooks-fail-closed.md): Od uživatelů: hook, který spadne nebo vyprší, ve výchozím stavu volání pustí.
- [`grok-users-third-party-oauth`](tips/grok-users-third-party-oauth.md): Od uživatelů: api.x.ai a proxy pro CLI mohou čerpat z různých limitů.
- [`grok-measure-usage-context`](tips/grok-measure-usage-context.md): /usage ukáže čerpání kreditu a /context zaplnění okna.
- [`grok-reasoning-effort`](tips/grok-reasoning-effort.md): Na konkrétní úkol použij --effort nebo /effort a v config.toml měj umírněný default.
- [`grok-context-compact-threshold`](tips/grok-context-compact-threshold.md): Na konci fáze použij /compact a u rostoucích session sniž auto_compact_threshold_percent.
- [`grok-instructions-inspect-rules`](tips/grok-instructions-inspect-rules.md): Grok načítá AGENTS.md, CLAUDE.md i složky s pravidly celé a bez limitu velikosti.
- [`grok-tools-compat-mcp`](tips/grok-tools-compat-mcp.md): Grok načítá MCP servery i z konfigurací Claude, Cursoru a .mcp.json.
- [`grok-reading-respect-gitignore`](tips/grok-reading-respect-gitignore.md): respect_gitignore je ve výchozím stavu vypnuté, takže hledání a čtení vidí i výstupy buildu.
- [`grok-tools-bash-output-limit`](tips/grok-tools-bash-output-limit.md): Nižší strop brání tomu, aby dlouhé logy zaplnily okno.
- [`grok-delegation-limit-subagents`](tips/grok-delegation-limit-subagents.md): Subagenti jsou ve výchozím stavu zapnutí a každý má vlastní kontext.
- [`grok-workflow-headless-bounds`](tips/grok-workflow-headless-bounds.md): Omez počet tahů, vypni nepotřebné hledání na webu a čti výstup v JSON.
- [`grok-workflow-disable-goal-workflows`](tips/grok-workflow-disable-goal-workflows.md): /goal a workflows běží mnoho kol nebo se rozvětví na subagenty.

### DeepSeek

- [`deepseek-users-attribution-header`](tips/deepseek-users-attribution-header.md): Od uživatelů: proměnlivý otisk na začátku system promptu může rozbít cache prefixu.
- [`deepseek-users-plugin-prefix`](tips/deepseek-users-plugin-prefix.md): Od uživatelů: plugin, který psal velikost session do system promptu, srazil čtení z cache na 14,6 %.
- [`deepseek-users-routed-cache`](tips/deepseek-users-routed-cache.md): Od uživatelů: pár ztracených prefixů může dělat čtvrtinu účtu, i když průměr vypadá dobře.
- [`deepseek-users-plan-then-flash`](tips/deepseek-users-plan-then-flash.md): Od uživatelů: Flash funguje dobře s úplným plánem a co v plánu chybí, to si domyslí.
- [`deepseek-users-effort-when-looping`](tips/deepseek-users-effort-when-looping.md): Od uživatelů: nízký effort není vždy levnější, když opakovaně selhává.
- [`deepseek-users-reasoning-content-400`](tips/deepseek-users-reasoning-content-400.md): Od uživatelů: starší routery a klienti zahazují text uvažování, který se u volání nástrojů musí posílat zpět.
- [`deepseek-users-harness-lockdown`](tips/deepseek-users-harness-lockdown.md): Od uživatelů: rozbor release candidate zjistil, že sandbox omezuje zápis, ne čtení ani síť.
- [`deepseek-setup-claude-code`](tips/deepseek-setup-claude-code.md): DeepSeek dokumentuje proměnné prostředí, které Claude Code nasměrují na jeho Anthropic kompatibilní endpoint.
- [`deepseek-routing-model-mapping`](tips/deepseek-routing-model-mapping.md): Požadavky na modely claude-opus běží na deepseek-v4-pro a účtují se cenou Pro.
- [`deepseek-reasoning-effort`](tips/deepseek-reasoning-effort.md): Ukázka DeepSeeku nastavuje CLAUDE_CODE_EFFORT_LEVEL=max, výchozí hodnota API je high.
- [`deepseek-budget-off-peak`](tips/deepseek-budget-off-peak.md): Ceny mimo špičku jsou poloviční oproti špičkovým.
- [`deepseek-cache-stable-prefix`](tips/deepseek-cache-stable-prefix.md): Cache je automatická a trefí jen shodný začátek.
- [`deepseek-context-compact-window`](tips/deepseek-context-compact-window.md): Ukázka nechá kontext narůst až na 786432 tokenů, než se zkompaktuje.
- [`deepseek-setup-codex-review-script`](tips/deepseek-setup-codex-review-script.md): DeepSeek nabízí skript, který přepíše nastavení Codexu; nejdřív ho stáhni a přečti.
- [`deepseek-tools-web-search-tokens`](tips/deepseek-tools-web-search-tokens.md): Samotné hledání na serveru se neúčtuje, ale jeho výsledky a shrnutí ano.
- [`deepseek-setup-opencode`](tips/deepseek-setup-opencode.md): OpenCode má providera DeepSeek vestavěného, proměnné prostředí nejsou potřeba.

### Antigravity CLI

- [`agy-users-cache-pause`](tips/agy-users-cache-pause.md): Od uživatelů: podle jedněch zveřejněných měření klesne po 15 minutách pauzy zásah do cache na nulu.
- [`agy-users-high-tier-long-turns`](tips/agy-users-high-tier-long-turns.md): Od uživatelů: podle příspěvku na fóru ztrácí nejsilnější model cache během dlouhých tahů.
- [`agy-users-compact-override-200k`](tips/agy-users-compact-override-200k.md): Od uživatelů: kdo naráží na brzké kompaktování, nastavuje práh absolutním číslem.
- [`agy-users-update-precheck-drain`](tips/agy-users-update-precheck-drain.md): Od uživatelů: bezpečnostní kontrola na pozadí dříve odčerpávala kvótu tarifu; novější verze to změnily.
- [`agy-users-ab-usage`](tips/agy-users-ab-usage.md): Od uživatelů: místo obecných rad si přečti kvótu před stejným úkolem a po něm.
- [`agy-budget-ai-credits-off`](tips/agy-budget-ai-credits-off.md): useG1Credits určuje, jestli po vyčerpání kvóty tarifu běží požadavky dál za placené AI kredity.
- [`agy-measure-usage-indicators`](tips/agy-measure-usage-indicators.md): Volitelné usageIndicators drží na očích zaplnění kontextu, zbývající kvótu a čas do obnovení.
- [`agy-delegation-scope-goal-swarm`](tips/agy-delegation-scope-goal-swarm.md): Autonomní a multiagentní příkazy mají velký dosah a /goal nemá strop iterací.
- [`agy-context-btw-side-question`](tips/agy-context-btw-side-question.md): /btw odpoví na vedlejší otázku na pozadí a nepřeruší hlavní konverzaci.

## Copilot CLI, Gemini CLI a OpenCode (28. prosince 2026)

Copilot CLI 1.0.129 a OpenCode 2.7.0 jsme zkontrolovali lokálně (nápověda, nastavení, načtení konfigurace) bez volání modelu. Karty pro Gemini jsme zkontrolovali proti dokumentaci verze 0.59.0 a `--help` (stabilní je 0.74.1) a platí jen pro licence Code Assist a placené API klíče. Cursor CLI je dnes součástí Grok Buildu.

### GitHub Copilot CLI

- [`copilot-measure-usage-context`](tips/copilot-measure-usage-context.md): /usage ukáže tokeny po modelech za session a /context to, co plní okno.
- [`copilot-budget-session-limit`](tips/copilot-budget-session-limit.md): --max-ai-credits nastaví měkký limit; neinteraktivní běh po jeho dosažení skončí.
- [`copilot-routing-model-effort-early`](tips/copilot-routing-model-effort-early.md): Změna modelu, effortu, velikosti kontextu nebo nástrojů uprostřed session zahodí cache.
- [`copilot-context-clear-compact`](tips/copilot-context-clear-compact.md): Dlouhé vlákno posílá celou historii s každým požadavkem; /ask drží odbočky mimo ni.
- [`copilot-rules-instruction-files`](tips/copilot-rules-instruction-files.md): Slučuje soubory Copilotu, AGENTS.md, CLAUDE.md i GEMINI.md, takže se posílají i duplicity.
- [`copilot-tools-trim-mcp`](tips/copilot-tools-trim-mcp.md): Definice nástrojů zvětšují kontext každého požadavku, i u vestavěného GitHub MCP serveru.
- [`copilot-delegation-subagent-models`](tips/copilot-delegation-subagent-models.md): Subagenti běží ve vlastních session a /fleet může spotřebovat víc AI kreditů.
- [`copilot-workflow-headless-permissions`](tips/copilot-workflow-headless-permissions.md): Povol jen nástroje, které úkol potřebuje; zákaz platí i při --allow-all.
- [`copilot-configuration-data-sync`](tips/copilot-configuration-data-sync.md): Lokální session se ve výchozím stavu synchronizují do GitHub účtu; synchronizace, telemetrie a trénování mají samostatné přepínače.

### Gemini CLI

- [`gemini-measure-stats`](tips/gemini-measure-stats.md): /stats model ukáže tokeny a kvótu po modelech; cachované tokeny uvidíš jen s API klíčem nebo Vertex AI.
- [`gemini-context-compression`](tips/gemini-context-compression.md): /compress nahradí historii shrnutím; model.compressionThreshold posouvá automatický bod.
- [`gemini-rules-memory-and-tree`](tips/gemini-rules-memory-and-tree.md): /memory show vypíše vše spojené; context.includeDirectoryTree jde vypnout.
- [`gemini-reading-geminiignore`](tips/gemini-reading-geminiignore.md): Cesty v .geminiignore přeskočí nástroje, které ho podporují, včetně odkazů přes @.
- [`gemini-tools-limit-mcp-output`](tips/gemini-tools-limit-mcp-output.md): includeTools je seznam povolených nástrojů serveru; tools.truncateToolOutputThreshold omezí dlouhé výstupy.
- [`gemini-delegation-subagent-turns`](tips/gemini-delegation-subagent-turns.md): Subagent drží hledání mimo hlavní historii, ale jeho smyčka má výchozích 30 kroků.
- [`gemini-budget-headless-turns`](tips/gemini-budget-headless-turns.md): model.maxSessionTurns zastaví zacyklený běh; JSON výstup obsahuje statistiky tokenů.
- [`gemini-configuration-privacy`](tips/gemini-configuration-privacy.md): privacy.usageStatisticsEnabled je ve výchozím stavu zapnuté; security.disableYoloMode zakáže schvalování všeho.

### OpenCode

- [`opencode-measure-stats`](tips/opencode-measure-stats.md): opencode stats ukáže zaznamenanou spotřebu po dnech, modelech a projektech.
- [`opencode-routing-subagent-models`](tips/opencode-routing-subagent-models.md): Subagent bez vlastního modelu zdědí model rodičovské session.
- [`opencode-reasoning-variants`](tips/opencode-reasoning-variants.md): provider/model#variant vybírá volby, třeba míru uvažování.
- [`opencode-context-compaction`](tips/opencode-context-compaction.md): compaction.buffer je volná část okna; větší hodnota znamená dřívější kompakci.
- [`opencode-rules-agents-md`](tips/opencode-rules-agents-md.md): Kde chybí AGENTS.md, čte OpenCode CLAUDE.md, i ten globální.
- [`opencode-tools-mcp-deny`](tips/opencode-tools-mcp-deny.md): Vypnutý server se nepřipojí a server se všemi nástroji zakázanými přijde i o instrukce.
- [`opencode-workflow-headless-steps`](tips/opencode-workflow-headless-steps.md): steps omezí počet kroků agenta; opencode run ho vybere přes --agent.
- [`opencode-cache-warming-cost`](tips/opencode-cache-warming-cost.md): Zahřívání posílá skutečné požadavky před vypršením cache; delší TTL zdražuje zápis.
- [`opencode-configuration-data`](tips/opencode-configuration-data.md): Některé bezplatné modely v Console jsou výjimkou ze zásady neuchovávání dat.

### Cursor CLI

- [`grok-reading-cursorignore-not-read`](tips/grok-reading-cursorignore-not-read.md): Cursor CLI je dnes součástí Grok Buildu a jeho terminálové rozhraní nečte .cursorignore ani .cursorindexingignore.

## Praktiky společné pro všechny nástroje

78. [`cross-measure-correct-solve`](tips/cross-measure-correct-solve.md): Fixni fixture a acceptance rubric; publikuj median, rozsah, cache fields a podíl správných běhů.
79. [`cross-ccusage`](tips/cross-ccusage.md): ccusage agreguje lokální Claude i Codex logy. Je to third-party software a jeho dolary jsou estimates, ne invoice.
80. [`cross-router-caution`](tips/cross-router-caution.md): Router dostává prompt, kód, credentials a tool calls. Bez security, privacy, compatibility a ToS review není poctivý univerzální snippet.
81. [`cross-handoff-file`](tips/cross-handoff-file.md): Před změnou CLI nebo session napiš objective, acceptance criteria, decisions, changed files, test results, risks a tři next actions.
82. [`cross-no-naive-truncation`](tips/cross-no-naive-truncation.md): Studie 2 848 Claude Code běhů ukázala, že jeden reducer zmenšil raw tool output, ale zvýšil paired reconstructed cost a zhoršil correctness. Měř cache i retry.
83. [`cross-parallel-small-batches`](tips/cross-parallel-small-batches.md): Paralelizuj jen nezávislé scope v nejmenším užitečném batchi, se stop conditions a aggregate telemetry.

## Hluboká zákoutí, 30. listopadu 2026

Těchto 22 karet pochází z míst, která běžné návody přeskakují: reference nastavení, proměnných prostředí a nástrojů Claude Code, zdrojový kód Codexu na tagu `rust-v0.166.0`, changelog a reference hooků Antigravity CLI a samotný git. Každá karta uvádí primární zdroj a lokální ověření. Karty se stavem `REPORTED` mají jen jednu vrstvu ověření a říkají, kterou.

### Startovní nastavení ke zkopírování

Bezpečné výchozí hodnoty z této sekce. Ke každému řádku patří karta níže, před ponecháním si přečti její kompromis.

```text
# Claude Code: ~/.claude/settings.json
{ "bashOutputMaxChars": 8000,
  "env": { "CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION": "20",
           "CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS": "3" } }

# Codex: ~/.codex/config.toml
tool_output_token_limit = 4000

# Codex: ~/.codex/local.config.toml, codex --profile local
web_search = "disabled"

# Antigravity CLI: /model -> Orchestrator, stejný model a Effort pro Planner i Executor

# Každé CLI: review a otázky na historii začni gitem
git diff --stat main...HEAD
git log -S'<text>' --oneline
```

### Claude Code 2.1.332

84. [`cc-tools-bash-inline-cap`](tips/cc-tools-bash-inline-cap.md): bashOutputMaxChars pod výchozí hranicí 30 000 znaků pošle dlouhý úspěšný výstup do souboru s krátkým náhledem. Claude ho otevře, jen když ho potřebuje.
85. [`cc-tools-failing-output-to-file`](tips/cc-tools-failing-output-to-file.md): Padající příkaz dostane jen výřez začátku a konce, zhruba 10 000 znaků, a žádnou cestu k souboru. Střed logu se ztratí.
86. [`cc-workflow-max-turns`](tips/cc-workflow-max-turns.md): claude -p --max-turns N nebo CLAUDE_CODE_MAX_TURNS zastaví skriptovaný běh, který by jinak dokola zkoušel úkol, jenž nedokončí.
87. [`cc-tools-web-search-cap`](tips/cc-tools-web-search-cap.md): CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION sníží výchozí strop 200 hledání, který sdílí hlavní konverzace i subagenti. Od 2.1.290 se v interaktivní session doplňuje zhruba 100 voláními za hodinu, s `-p` platí na každý turn.
88. [`cc-reading-file-read-cap`](tips/cc-reading-file-read-cap.md): CLAUDE_CODE_FILE_READ_MAX_OUTPUT_TOKENS pod výchozím limitem (aspoň 25 000 tokenů) přiměje Clauda číst velké soubory po částech, ne celé najednou. `REPORTED`
89. [`cc-delegation-cap-fanout`](tips/cc-delegation-cap-fanout.md): Sloučeno do této karty.

### Codex CLI 0.166.0 (ze zdrojového kódu)

90. [`codex-tools-output-token-limit`](tips/codex-tools-output-token-limit.md): Klíč v config.toml přepíše výchozí ořezávání výstupů nástrojů daného modelu. Dodávaný katalog používá 10 000 tokenů.
91. [`codex-reasoning-goal-token-budget`](tips/codex-reasoning-goal-token-budget.md): [goals] max_goal_token_budget nastaví maximum i výchozí rozpočet tokenů pro nové cíle. Započítávají se i tokeny subagentů.
92. [`codex-tools-web-search-disabled`](tips/codex-tools-web-search-disabled.md): web_search = "disabled" v config.toml má přednost před feature flagy. Přes profily ho necháš zapnuté jen tam, kde je potřeba.
93. [`codex-reasoning-rollout-budget`](tips/codex-reasoning-rollout-budget.md): features.rollout_budget umí omezit vážené tokeny na běh s připomínkami, ve verzi 0.166.0 je ale ve vývoji a vypnutý. `REPORTED`
94. [`codex-measure-debug-models`](tips/codex-measure-debug-models.md): codex debug models --bundled vypíše katalog modelů z tvého buildu jako JSON bez obnovení po síti: kontextové okno, ořezávání, verbosity a reasoning summary.

### Antigravity CLI 1.5.20

95. [`agy-routing-orchestrator-same-pair`](tips/agy-routing-orchestrator-same-pair.md): V /model stejný model a Effort pro Planner i Executor vynechá fázi plánování a provedení. Výchozí Effort je high.
96. [`agy-tools-preinvocation-turn-cap`](tips/agy-tools-preinvocation-turn-cap.md): Hook PreInvocation běží před každým voláním modelu a může vrátit terminationBehavior terminate. Strop nebo blokace pak nestojí žádné tokeny modelu.
97. [`agy-workflow-conversation-fail-fast`](tips/agy-workflow-conversation-fail-fast.md): Od 1.5.20 neznámé ID v --conversation skončí nenulovým kódem. Dřív skript tiše platil za novou konverzaci.
98. [`agy-configuration-settings-per-job`](tips/agy-configuration-settings-per-job.md): agy --settings přijme JSON nebo soubor s klíči settings.json jen pro tuto session a nikdy ho neuloží.
99. [`agy-cache-compact-keeps-prefix`](tips/agy-cache-compact-keeps-prefix.md): Kompaktování zachová deklarace nástrojů, takže API modelu může znovu použít cacheovaný začátek promptu. `REPORTED`
100. [`agy-measure-headless-finished-reason`](tips/agy-measure-headless-finished-reason.md): S --output-format json má finished_reason hodnotu print_timeout, když odpověď useknul --print-timeout.

### Git pro všechna CLI

101. [`cross-git-pickaxe-history`](tips/cross-git-pickaxe-history.md): git log -S a -G vrátí přesně ty commity, které řetězec přidaly nebo odebraly. Agent nemusí číst historii soubor po souboru.
102. [`cross-git-diff-stat-first`](tips/cross-git-diff-stat-first.md): Souhrn --stat má pár řádků. Agent pak otevře diff jen u relevantních souborů, ne celou změnu.
103. [`cross-git-hooks-deterministic-gate`](tips/cross-git-hooks-deterministic-gate.md): Hook pre-commit nebo pre-push spustí lint, typy a testy se stručným výstupem. Funguje pro každé CLI i pro lidi, ještě než agent utratí tahy.
104. [`cross-git-range-diff-rereview`](tips/cross-git-range-diff-rereview.md): Po rebase nebo opravách git range-diff ukáže, jak se každý commit změnil mezi dvěma verzemi větve. Agent nemusí dělat review všeho znovu. `REPORTED`
105. [`cross-git-sparse-checkout-scope`](tips/cross-git-sparse-checkout-scope.md): Sparse worktree obsahuje vybrané složky a k nim soubory z kořene a nadřazených složek. Vyhledávání a výpisy zůstanou malé. `REPORTED`

## Jak guide nezestárne

Jednou měsíčně zkontroluj vendor docs, pricing a `--help`; okamžitě po release, která mění modely, cache, profily, compact nebo subagenty. Pět benchmark families opakuj čtvrtletně nebo při změně defaultu. Každé nové procento musí mít raw runs, verzi, billing mode, fixní prompt, fixture, median, rozsah a quality result.

Konkrétní URL a kadence jsou v [`CHANGELOG_WATCH.md`](CHANGELOG_WATCH.md). Copy-paste bloky najdeš v [`PROMPT_LIBRARY.md`](PROMPT_LIBRARY.md), data v [`research/findings.json`](research/findings.json), měření v [`research/measurements.md`](research/measurements.md) a kompletní rozhodování o zdrojích v [`research/sources.md`](research/sources.md).

## Hlavní zdroje

- [Claude Code costs](https://code.claude.com/docs/en/costs), [subagents](https://code.claude.com/docs/en/sub-agents), [prompt caching](https://code.claude.com/docs/en/prompt-caching) a [MCP](https://code.claude.com/docs/en/mcp), přístup 21. 8. 2026.
- [Codex config reference](https://learn.chatgpt.com/docs/config-file/config-reference), [advanced config](https://learn.chatgpt.com/docs/config-file/config-advanced), [non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode) a [pricing](https://learn.chatgpt.com/docs/pricing), přístup 21. 8. 2026.
- [Claude pricing](https://claude.com/pricing), [dostupnost Claude v Česku](https://support.claude.com/en/articles/8461763-where-can-i-access-claude), [podporované země ChatGPT](https://help.openai.com/cs-cz/articles/7947663-podporovan%C3%A9-zem%C4%9B-pro-chatgpt) a [kurz USD/CZK ČNB](https://www.cnb.cz/cs/financni-trhy/devizovy-trh/kurzy-devizoveho-trhu/kurzy-devizoveho-trhu/vybrane.html?do=31.12.2026&mena=USD&od=01.01.2026), ověřeno 21. 8. 2026; ceny Claude a kurz znovu 27. 12. 2026.
- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), procenta použita jen v mezích dané studie.
- [Antigravity CLI reference](https://antigravity.google/docs/cli/reference), [modely](https://antigravity.google/docs/models), [ceník](https://antigravity.google/pricing) a [changelog Antigravity CLI](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md).
