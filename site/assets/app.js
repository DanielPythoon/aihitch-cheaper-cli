const UI = {
  cs: {
    skip: 'Přeskočit na obsah', openNavigation: 'Otevřít navigaci', closeNavigation: 'Zavřít navigaci',
    mainNavigation: 'Hlavní navigace', contentNavigation: 'Obsah AI HITCH', navigation: 'Navigace',
    librarySummary: 'Souhrn knihovny', documentReader: 'Čtečka dokumentu',
    search: 'Hledat', interfaceLanguage: 'Jazyk rozhraní', library: 'Knihovna', allTips: 'Všechny tipy',
    guides: 'Průvodci', evidence: 'Evidence', measurements: 'Měření', sourceLedger: 'Zdroje', tipsLower: 'tipů',
    fieldGuideEyebrow: 'Měřený field guide',
    libraryTitle: 'Levnější CLI sessions bez falešných zkratek',
    heroLineA: 'Méně bloudění.', heroLineB: 'Více ověřené práce.',
    contextTitle: 'Kontextové okno', contextNote: 'Ilustrace, ne měření',
    contextWide: 'Celé repo', contextFocused: 'Cílené hledání',
    contextWidePrompt: 'projdi celé repo a oprav přihlášení', contextWideText: 'Okno plní i soubory, které s úkolem nesouvisí.',
    contextFocusedText: 'Do okna jde jen to, co úkol potřebuje.', contextUseful: 'k úkolu', contextNoise: 'navíc', contextSkipped: 'vynecháno',
    contextFill: 'Zaplnění okna', contextFull: 'skoro plné', contextRoom: 'zbývá místo',
    exploreTips: 'Prozkoumat tipy', t3Cta: 'T3 Code', t3Note: 'Agenti z telefonu', t3Href: 'https://aihitch.cz/labs/t3-code/cs/', methodology: 'Metoda AI HITCH',
    repoCta: 'Open source na GitHubu', repoCtaNote: 'Přidejte tip nebo opravu',
    libraryLead: 'Ověřené postupy pro Claude Code, Codex, Mistral Vibe, Antigravity, Grok Build, DeepSeek, Copilot CLI, Gemini CLI a OpenCode, které dávají cenu, kapacitu a kvalitu do stejné rovnice.',
    mainGuides: 'Hlavní průvodci', readGuide: 'Číst průvodce',
    methodologyNote: 'Mechanismus, verze a riziko jsou oddělené od marketingového procenta.',
    seeMeasurements: 'Prohlédnout měření', tipLibrary: 'Knihovna tipů', practicalTips: 'praktických tipů',
    soundtrackEyebrow: 'Soundtrack k field guide', soundtrackTitle: 'Každá session je dohoda',
    soundtrackAnalogy: 'Ty dáváš modelu kontext, tokeny a oprávnění. On ti dluží ověřitelný výsledek. Tenhle návod pomáhá nastavit podmínky dřív, než začne běh.',
    dealInput: 'Vklad', dealContext: 'kontext', dealPrice: 'Cena', dealTokens: 'tokeny / kvóta',
    dealReturn: 'Protihodnota', dealOutcome: 'ověřený výsledek', playOnYouTube: 'Pustit na YouTube',
    openSoundtrack: 'Pustit soundtrack Deal With Us na YouTube (otevře se v novém panelu)',
    searchTips: 'Hledat v tipech', searchPlaceholder: 'Slova z názvu, problému nebo příkazu…', tool: 'Nástroj',
    toolAll: 'Všechny nástroje', toolCross: 'Společné', toolsTitle: 'Přehled nástrojů: instalace, účtování, spotřeba', toolInstall: 'Instalace', toolBilling: 'Účtování', toolUsage: 'Kde je spotřeba', toolDocs: 'Dokumentace', toolChecked: 'Ověřeno', moreFilters: 'Filtry a řazení',
    impact: 'Dopad', allImpacts: 'Každý dopad', impact_high: 'Vysoký dopad', impact_medium: 'Střední dopad', impact_low: 'Malý dopad',
    situation: 'Situace', allSituations: 'Všechny situace', 'situation_long-session': 'Dlouhá session', 'situation_large-repo': 'Velké repo',
    'situation_build-log': 'Drahý log z buildu', situation_ci: 'CI a skripty', situation_community: 'Tipy od uživatelů',
    sort: 'Řazení', sort_impact: 'Podle dopadu', sort_verified: 'Naposledy zkontrolované', sort_effort: 'Nejrychleji zavedené',
    copyCommand: 'Kopírovat příkaz', commandCopied: 'Příkaz zkopírován', checkedOn: 'Zkontrolováno {date}', versions: 'Verze: {value}',
    stale: 'Starší než 90 dní, ověř znovu', startEyebrow: 'Pět kroků na nástroj', startTitle: 'Začni tady',
    startLead: 'Kroky s největší pákou. Úspory jsme u nich neměřili, pořadí je náš odhad dopadu.', startMore: 'Recepty a pravidla ke zkopírování',
    allTools: 'Všechny nástroje', category: 'Kategorie', allCategories: 'Všechny kategorie',
    allEvidence: 'Všechny úrovně', clearFilters: 'Vymazat filtry', breadcrumbs: 'Drobečková navigace',
    statVerified: 'ověřených', statNew: 'nových ve 2.2', riskIn: 'Riziko: {value}', effortIn: 'Náročnost: {value}',
    value_VERIFIED: 'Ověřeno', value_REPORTED: 'Ohlášeno', value_UNVERIFIED: 'Neověřeno',
    value_low: 'nízké', value_medium: 'střední', value_high: 'vysoké',
    value_benchmarked: 'změřená', value_unquantified: 'nevyčíslená',
    'category_model-routing': 'Volba modelu', 'category_reasoning-budget': 'Rozpočet uvažování', 'category_context-hygiene': 'Hygiena kontextu',
    category_measurement: 'Měření', 'category_instruction-layer': 'Instrukce', 'category_cache-economics': 'Ekonomika cache',
    'category_tool-layer': 'Nástroje', 'category_output-discipline': 'Stručnost výstupu', 'category_reading-strategy': 'Strategie čtení',
    category_workflow: 'Postup práce', category_delegation: 'Delegování', category_configuration: 'Nastavení',
    'category_cost-guardrails': 'Pojistky nákladů', 'category_output-control': 'Řízení výstupu',
    copyLink: 'Kopírovat odkaz', sectionLink: 'Odkaz na sekci {title}', rawMarkdown: 'Zdrojový Markdown', opensNewTab: 'Otevře se v novém panelu',
    onThisPage: 'Na této stránce', documentContents: 'Obsah dokumentu', loadingDocument: 'Načítání dokumentu…',
    backToTop: 'Nahoru', loading: 'Načítání…', resultOne: '1 výsledek', resultMany: '{count} výsledků',
    resultOf: '{shown} z {total} tipů', noResults: 'Žádný odpovídající tip',
    noResultsBody: 'Zkus širší dotaz nebo vymaž některý filtr.', findingsUnavailable: 'Knihovnu tipů nelze načíst',
    retry: 'Zkusit znovu', backToLibrary: 'Zpět do knihovny', guide: 'Průvodce', tip: 'Tip',
    evidenceDocument: 'Evidence', projectDocument: 'Projektový dokument', documentLoaded: 'Načten dokument {title}',
    libraryLoaded: 'Načtena knihovna s {count} tipy', copied: 'Zkopírováno', copy: 'Kopírovat',
    copyFailed: 'Kopírování selhalo', linkCopied: 'Odkaz byl zkopírován', linkCopyFailed: 'Odkaz se nepodařilo zkopírovat',
    documentError: 'Dokument se nepodařilo načíst', notFound: 'Soubor nebyl nalezen.',
    networkError: 'Server neodpověděl nebo bylo přerušeno spojení.', parseError: 'Obsah dokumentu se nepodařilo bezpečně zpracovat.',
    technicalDetails: 'Technické podrobnosti', dataTable: 'Datová tabulka', scrollableTable: 'Posuvná tabulka: {title}',
    codeBlock: 'Blok kódu', codeLanguage: 'Jazyk: {language}', interfaceThemeSystem: 'Vzhled: systémový',
    interfaceThemeDark: 'Vzhled: tmavý', interfaceThemeLight: 'Vzhled: světlý',
    verifiedExplanation: 'Mechanismus nebo zdroj byl ověřen; úspora zůstává závislá na podmínkách měření.',
    reportedExplanation: 'Tvrzení má dohledatelný zdroj, ale tento projekt výsledek samostatně nezopakoval.',
    unverifiedExplanation: 'Tvrzení zatím nemá dokončené ověření.', appliesFrom: 'Platí od', verifiedOn: 'Ověřeno',
    effort: 'Náročnost', savings: 'Úspora', risk: 'Riziko', stableId: 'Stabilní ID',
    themeChanged: 'Vzhled změněn: {theme}', filterCount: 'Filtr zobrazuje {shown} z {total} tipů.',
    menuOpened: 'Navigace otevřena', menuClosed: 'Navigace zavřena', noSections: 'Dokument nemá další sekce',
  },
  en: {
    skip: 'Skip to content', openNavigation: 'Open navigation', closeNavigation: 'Close navigation',
    mainNavigation: 'Main navigation', contentNavigation: 'AI HITCH content', navigation: 'Navigation',
    librarySummary: 'Library summary', documentReader: 'Document reader',
    search: 'Search', interfaceLanguage: 'Interface language', library: 'Library', allTips: 'All tips',
    guides: 'Guides', evidence: 'Evidence', measurements: 'Measurements', sourceLedger: 'Source ledger', tipsLower: 'tips',
    fieldGuideEyebrow: 'Measured field guide',
    libraryTitle: 'Cheaper CLI sessions without false shortcuts',
    heroLineA: 'Less wandering.', heroLineB: 'More verified work.',
    contextTitle: 'Context window', contextNote: 'Illustration, not a measurement',
    contextWide: 'Whole repo', contextFocused: 'Targeted search',
    contextWidePrompt: 'read the whole repo and fix the login', contextWideText: 'Files that have nothing to do with the task fill the window too.',
    contextFocusedText: 'Only what the task needs goes into the window.', contextUseful: 'for the task', contextNoise: 'extra', contextSkipped: 'left out',
    contextFill: 'Window fill', contextFull: 'almost full', contextRoom: 'room left',
    exploreTips: 'Explore the tips', t3Cta: 'T3 Code', t3Note: 'Agents from your phone', t3Href: 'https://aihitch.cz/labs/t3-code/', methodology: 'AI HITCH method',
    repoCta: 'Open source on GitHub', repoCtaNote: 'Suggest a tip or a fix',
    libraryLead: 'Verified practices for Claude Code, Codex, Mistral Vibe, Antigravity, Grok Build, DeepSeek, Copilot CLI, Gemini CLI, and OpenCode that put cost, capacity, and quality into the same equation.',
    mainGuides: 'Main guides', readGuide: 'Read the guide',
    methodologyNote: 'Mechanism, version, and risk are kept separate from a marketing percentage.',
    seeMeasurements: 'Review the measurements', tipLibrary: 'Tip library', practicalTips: 'practical tips',
    soundtrackEyebrow: 'Field-guide soundtrack', soundtrackTitle: 'Every session is a deal',
    soundtrackAnalogy: 'You give the model context, tokens, and authority. It owes you a verifiable outcome. This guide helps set the terms before the run begins.',
    dealInput: 'Input', dealContext: 'context', dealPrice: 'Price', dealTokens: 'tokens / quota',
    dealReturn: 'Return', dealOutcome: 'verified outcome', playOnYouTube: 'Play on YouTube',
    openSoundtrack: 'Play the Deal With Us soundtrack on YouTube (opens in a new tab)',
    searchTips: 'Search tips', searchPlaceholder: 'Words from a title, problem, or command…', tool: 'Tool',
    toolAll: 'All tools', toolCross: 'Cross-tool', toolsTitle: 'Tool overview: install, billing, usage', toolInstall: 'Install', toolBilling: 'Billing', toolUsage: 'Where usage shows', toolDocs: 'Docs', toolChecked: 'Checked', moreFilters: 'Filters and sorting',
    impact: 'Impact', allImpacts: 'Any impact', impact_high: 'High impact', impact_medium: 'Medium impact', impact_low: 'Low impact',
    situation: 'Situation', allSituations: 'All situations', 'situation_long-session': 'Long session', 'situation_large-repo': 'Large repository',
    'situation_build-log': 'Expensive build log', situation_ci: 'CI and scripts', situation_community: 'Tips from users',
    sort: 'Sort by', sort_impact: 'Impact', sort_verified: 'Last checked', sort_effort: 'Quickest to apply',
    copyCommand: 'Copy command', commandCopied: 'Command copied', checkedOn: 'Checked {date}', versions: 'Versions: {value}',
    stale: 'Older than 90 days, check again', startEyebrow: 'Five steps per tool', startTitle: 'Start here',
    startLead: 'The steps with the most leverage. We have not measured their savings; the order is our estimate of impact.', startMore: 'Recipes and copy-ready rules',
    allTools: 'All tools', category: 'Category', allCategories: 'All categories',
    allEvidence: 'All evidence levels', clearFilters: 'Clear filters', breadcrumbs: 'Breadcrumbs',
    statVerified: 'verified', statNew: 'new in 2.2', riskIn: 'Risk: {value}', effortIn: 'Effort: {value}',
    value_VERIFIED: 'Verified', value_REPORTED: 'Reported', value_UNVERIFIED: 'Unverified',
    value_low: 'low', value_medium: 'medium', value_high: 'high',
    value_benchmarked: 'benchmarked', value_unquantified: 'unquantified',
    copyLink: 'Copy link', sectionLink: 'Link to section {title}', rawMarkdown: 'Raw Markdown', opensNewTab: 'Opens in a new tab',
    onThisPage: 'On this page', documentContents: 'Document contents', loadingDocument: 'Loading document…',
    backToTop: 'Back to top', loading: 'Loading…', resultOne: '1 result', resultMany: '{count} results',
    resultOf: '{shown} of {total} tips', noResults: 'No matching tip',
    noResultsBody: 'Try a broader query or clear one of the filters.', findingsUnavailable: 'The tip library could not be loaded',
    retry: 'Retry', backToLibrary: 'Back to library', guide: 'Guide', tip: 'Tip',
    evidenceDocument: 'Evidence', projectDocument: 'Project document', documentLoaded: 'Loaded {title}',
    libraryLoaded: 'Loaded a library of {count} tips', copied: 'Copied', copy: 'Copy',
    copyFailed: 'Copy failed', linkCopied: 'Link copied', linkCopyFailed: 'Could not copy the link',
    documentError: 'The document could not be loaded', notFound: 'The file was not found.',
    networkError: 'The server did not respond or the connection was interrupted.', parseError: 'The document could not be processed safely.',
    technicalDetails: 'Technical details', dataTable: 'Data table', scrollableTable: 'Scrollable table: {title}',
    codeBlock: 'Code block', codeLanguage: 'Language: {language}', interfaceThemeSystem: 'Theme: system',
    interfaceThemeDark: 'Theme: dark', interfaceThemeLight: 'Theme: light',
    verifiedExplanation: 'The mechanism or source was verified; savings remain specific to the measured conditions.',
    reportedExplanation: 'The claim has a traceable source, but this project did not reproduce the outcome.',
    unverifiedExplanation: 'The claim does not yet have completed verification.', appliesFrom: 'Applies from', verifiedOn: 'Verified',
    effort: 'Effort', savings: 'Savings', risk: 'Risk', stableId: 'Stable ID',
    themeChanged: 'Theme changed: {theme}', filterCount: 'Filter shows {shown} of {total} tips.',
    menuOpened: 'Navigation opened', menuClosed: 'Navigation closed', noSections: 'This document has no additional sections',
  },
};

const DOCUMENTS = new Map([
  ['FIELD_GUIDE_CS.md', { type: 'guide', language: 'cs', label: 'Levnější CLI Sessions' }],
  ['FIELD_GUIDE_EN.md', { type: 'guide', language: 'en', label: 'Cheaper CLI Sessions' }],
  ['START_HERE_CS.md', { type: 'guide', language: 'cs', label: 'Začni tady' }],
  ['START_HERE_EN.md', { type: 'guide', language: 'en', label: 'Start here' }],
  ['PROMPT_LIBRARY.md', { type: 'guide', language: 'en', label: 'Prompt Library' }],
  ['research/measurements.md', { type: 'evidence', language: 'en', label: 'Measurements' }],
  ['research/sources.md', { type: 'evidence', language: 'en', label: 'Source ledger' }],
  ['CHANGELOG_WATCH.md', { type: 'evidence', language: 'en', label: 'Changelog watch' }],
]);

// Filled from research/tools.json, the one list of tools.
const TOOL_LABELS = {};

// Retired tip ids: old links open the card that absorbed them.
const TIP_ALIASES = {
  'tips/cc-delegation-concurrent-subagents-env.md': 'tips/cc-delegation-cap-fanout.md',
  'tips/cc-reading-skeleton.md': 'tips/cc-reading-targeted.md',
  'tips/codex-tools-output-limit-and-web.md': 'tips/codex-tools-output-token-limit.md',
};

const TIP_SECTION_LABELS = new Set([
  'What it fixes', 'In Czech', 'Why it works', 'Do this', 'What it costs you',
  'How to verify it worked', 'Savings evidence', 'Quality gate', 'Sources',
  'Anti-pattern caught', 'Contradictions resolved',
]);

// Czech card headings keep the English anchor ids, so ?section= links work in both languages.
const TIP_SECTION_IDS = new Map([
  ['Co to řeší', 'What it fixes'], ['Stručně', 'In Czech'], ['Proč to funguje', 'Why it works'], ['Postup', 'Do this'],
  ['Co tě to stojí', 'What it costs you'], ['Jak ověřit, že to funguje', 'How to verify it worked'],
  ['Doklad úspory', 'Savings evidence'], ['Kontrola kvality', 'Quality gate'], ['Zdroje', 'Sources'],
  ['Zachycený antivzor', 'Anti-pattern caught'], ['Vyřešené rozpory', 'Contradictions resolved'],
]);

// Czech cards live next to the English ones; the address stays tips/<id>.md.
function documentFile(path) {
  return state.uiLocale === 'cs' && /^tips\/[^/]+\.md$/.test(path) ? path.replace('tips/', 'tips/cs/') : path;
}

const els = {
  root: document.documentElement,
  body: document.body,
  main: document.querySelector('#main-content'),
  header: document.querySelector('#app-header'),
  headerActions: document.querySelector('#header-actions'),
  headerContextType: document.querySelector('#header-context-type'),
  headerContextTitle: document.querySelector('#header-context-title'),
  menuTrigger: document.querySelector('#menu-trigger'),
  drawerClose: document.querySelector('#drawer-close'),
  nav: document.querySelector('#site-navigation'),
  backdrop: document.querySelector('#nav-backdrop'),
  themeToggle: document.querySelector('#theme-toggle'),
  routeStatus: document.querySelector('#route-status'),
  progress: document.querySelector('#reading-progress span'),
  library: document.querySelector('#library-view'),
  reader: document.querySelector('#reader-view'),
  results: document.querySelector('#tip-results'),
  resultSummary: document.querySelector('#result-summary'),
  query: document.querySelector('#tip-query'),
  tool: document.querySelector('#tool-filter'),
  toolOverview: document.querySelector('#tool-overview-list'),
  moreFilters: document.querySelector('#more-filters'),
  impact: document.querySelector('#impact-filter'),
  situation: document.querySelector('#situation-filter'),
  sort: document.querySelector('#sort-order'),
  filterForm: document.querySelector('#tip-filters'),
  startHere: document.querySelector('#start-here'),
  startGrid: document.querySelector('#start-grid'),
  contextDemo: document.querySelector('#context-demo'),
  startMore: document.querySelector('#start-more'),
  category: document.querySelector('#category-filter'),
  evidence: document.querySelector('#evidence-filter'),
  clearFilters: document.querySelector('#clear-filters'),
  content: document.querySelector('#document-content'),
  documentType: document.querySelector('#reader-document-type'),
  rawLink: document.querySelector('#raw-link'),
  copySectionLink: document.querySelector('#copy-section-link'),
  localToc: document.querySelector('#local-toc'),
  localTocLinks: document.querySelector('#local-toc-links'),
  mobileToc: document.querySelector('#mobile-toc'),
  mobileTocLinks: document.querySelector('#mobile-toc-links'),
  mobileCurrentSection: document.querySelector('#mobile-current-section'),
  backToTop: document.querySelector('#back-to-top'),
};

const state = {
  tools: [],
  findings: [],
  findingsById: new Map(),
  findingsError: null,
  uiLocale: 'cs',
  route: { view: 'library' },
  navOpen: false,
  lastNavFocus: null,
  currentDocPath: null,
  currentRaw: null,
  currentRendered: null,
  currentTitle: '',
  currentDocumentLanguage: 'cs',
  docCache: new Map(),
  requestId: 0,
  abortController: null,
  scrollFrame: 0,
  scrollHashEnabled: false,
  activeSection: '',
  filterAnnouncementTimer: 0,
  isComposingSearch: false,
  focusMainAfterRoute: false,
  focusSearchAfterRoute: false,
};

const FILTER_KEYS = ['q', 'tool', 'category', 'evidence', 'impact', 'situation', 'sort'];
const IMPACT_ORDER = { high: 0, medium: 1, low: 2 };
const STALE_AFTER_DAYS = 90;
const haystacks = new WeakMap();
const wideStart = matchMedia('(min-width: 64rem)');
const wideFilters = matchMedia('(min-width: 48rem)');
const desktopNavigation = matchMedia('(min-width: 64rem)');
const systemTheme = matchMedia('(prefers-color-scheme: light)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const EASE_OUT = 'cubic-bezier(.16,1,.3,1)';

function t(key, variables = {}) {
  const template = UI[state.uiLocale]?.[key] ?? UI.en[key] ?? key;
  return Object.entries(variables).reduce(
    (value, [name, replacement]) => value.replaceAll(`{${name}}`, String(replacement)),
    template,
  );
}

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('—', ':')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function foldText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('en');
}

function searchWords(query = '') {
  return foldText(query).split(/\s+/).filter(Boolean);
}

// Escapes text and wraps diacritic-insensitive matches in <mark>.
function highlight(text, words) {
  const value = String(text);
  if (!words.length) return escapeHtml(value);
  const chars = Array.from(value);
  let folded = '';
  const origin = [];
  chars.forEach((char, index) => {
    for (const unit of foldText(char).split('')) { folded += unit; origin.push(index); }
  });
  const hit = new Array(chars.length).fill(false);
  for (const word of words) {
    for (let at = folded.indexOf(word); at >= 0; at = folded.indexOf(word, at + word.length)) {
      for (let i = at; i < at + word.length; i++) hit[origin[i]] = true;
    }
  }
  let html = '';
  for (let start = 0; start < chars.length;) {
    let end = start + 1;
    while (end < chars.length && hit[end] === hit[start]) end++;
    const part = escapeHtml(chars.slice(start, end).join(''));
    html += hit[start] ? `<mark>${part}</mark>` : part;
    start = end;
  }
  return html;
}

function valueLabel(value) {
  const key = `value_${value}`;
  const label = t(key);
  return label === key ? value : label;
}

function versionsLabel(finding) {
  const applies = finding?.applies_to;
  return (state.uiLocale === 'cs' && applies?.tool_versions_cs) || applies?.tool_versions;
}

function categoryLabel(value = '') {
  const key = `category_${value}`;
  const translated = t(key);
  if (translated !== key) return translated;
  return value.split('-').map(part => part ? part[0].toUpperCase() + part.slice(1) : '').join(' ');
}

function announce(message) {
  els.routeStatus.textContent = '';
  requestAnimationFrame(() => { els.routeStatus.textContent = message; });
}

function applyStaticTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-href]').forEach(element => {
    element.setAttribute('href', t(element.dataset.i18nHref));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(element => {
    element.setAttribute('aria-label', t(element.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
  });

  document.querySelectorAll('[data-locale]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.locale === state.uiLocale));
  });

  for (const element of [els.headerActions, els.nav, els.library, document.querySelector('.reader-toolbar'), els.mobileToc, els.localToc]) {
    if (element) element.lang = state.uiLocale;
  }

  document.querySelectorAll('[data-route-view="library"]').forEach(link => {
    link.href = buildLibraryHref(state.uiLocale, currentFilters());
  });

  updateThemeControl();
}

function preferredLocaleForDocument(path) {
  if (path === 'FIELD_GUIDE_CS.md' || path === 'START_HERE_CS.md') return 'cs';
  if (path === 'FIELD_GUIDE_EN.md' || path === 'START_HERE_EN.md') return 'en';
  return null;
}

function documentLanguage(path) {
  if (path.startsWith('tips/')) return state.uiLocale;
  return DOCUMENTS.get(path)?.language || state.uiLocale;
}

function resolveInitialLocale() {
  const params = new URLSearchParams(location.search);
  const requested = params.get('lang');
  if (requested === 'cs' || requested === 'en') return requested;
  const doc = sanitizeDocPath(params.get('doc'));
  const fromDocument = doc ? preferredLocaleForDocument(doc) : null;
  if (fromDocument) return fromDocument;
  try {
    const saved = localStorage.getItem('aihitch-locale');
    if (saved === 'cs' || saved === 'en') return saved;
  } catch { /* Local storage may be blocked. */ }
  return 'cs';
}

function setUiLocale(locale, { navigateGuide = true } = {}) {
  if (locale !== 'cs' && locale !== 'en') return;

  if (navigateGuide && state.route.view === 'reader') {
    if (state.currentDocPath === 'START_HERE_CS.md' && locale === 'en') {
      navigate(buildDocHref('START_HERE_EN.md', { locale: 'en' }), { focusMain: true });
      return;
    }
    if (state.currentDocPath === 'START_HERE_EN.md' && locale === 'cs') {
      navigate(buildDocHref('START_HERE_CS.md', { locale: 'cs' }), { focusMain: true });
      return;
    }
    if (state.currentDocPath === 'FIELD_GUIDE_CS.md' && locale === 'en') {
      navigate(buildDocHref('FIELD_GUIDE_EN.md', { locale: 'en' }), { focusMain: true });
      return;
    }
    if (state.currentDocPath === 'FIELD_GUIDE_EN.md' && locale === 'cs') {
      navigate(buildDocHref('FIELD_GUIDE_CS.md', { locale: 'cs' }), { focusMain: true });
      return;
    }
  }

  state.uiLocale = locale;
  try { localStorage.setItem('aihitch-locale', locale); } catch { /* Non-critical. */ }

  const url = new URL(location.href);
  url.searchParams.set('lang', locale);
  history.replaceState(null, '', url);
  state.route = parseRoute();
  applyStaticTranslations();
  populateFilterOptions();

  if (state.route.view === 'library') {
    els.root.lang = locale;
    renderLibrary();
    updateHeaderContext();
    document.title = `${state.uiLocale === 'cs' ? 'Levnější CLI sessions' : 'Cheaper CLI Sessions'} · AI HITCH`;
  } else if (state.currentDocPath.startsWith('tips/')) {
    loadDocument(state.currentDocPath);
  } else if (state.currentRaw) {
    renderCurrentDocument();
  }
}

function effectiveTheme(preference) {
  return preference === 'system' ? (systemTheme.matches ? 'light' : 'dark') : preference;
}

function applyTheme(preference, { persist = false, shouldAnnounce = false } = {}) {
  if (!['system', 'dark', 'light'].includes(preference)) preference = 'system';
  els.root.dataset.themePreference = preference;
  els.root.dataset.theme = effectiveTheme(preference);
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content',
    els.root.dataset.theme === 'light' ? '#fafaf4' : '#101013',
  );
  if (persist) {
    try { localStorage.setItem('aihitch-theme', preference); } catch { /* Non-critical. */ }
  }
  updateThemeControl();
  if (shouldAnnounce) announce(t('themeChanged', { theme: themeLabel(preference) }));
}

function themeLabel(preference) {
  return preference === 'dark'
    ? t('interfaceThemeDark').split(': ').at(-1)
    : preference === 'light'
      ? t('interfaceThemeLight').split(': ').at(-1)
      : t('interfaceThemeSystem').split(': ').at(-1);
}

function updateThemeControl() {
  const preference = els.root.dataset.themePreference || 'system';
  const key = preference === 'dark' ? 'interfaceThemeDark' : preference === 'light' ? 'interfaceThemeLight' : 'interfaceThemeSystem';
  els.themeToggle.setAttribute('aria-label', t(key));
  els.themeToggle.title = t(key);
}

function cycleTheme() {
  const sequence = ['system', 'dark', 'light'];
  const current = els.root.dataset.themePreference || 'system';
  const next = sequence[(sequence.indexOf(current) + 1) % sequence.length];
  applyTheme(next, { persist: true, shouldAnnounce: true });
}

function getFocusable(container) {
  return [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')]
    .filter(element => {
      const style = getComputedStyle(element);
      return !element.hidden
        && style.visibility !== 'hidden'
        && style.display !== 'none'
        && element.getClientRects().length > 0
        && !element.closest('details:not([open])');
    });
}

function syncNavigationMode() {
  if (desktopNavigation.matches) {
    state.navOpen = false;
    els.body.classList.remove('nav-open', 'no-scroll');
    els.menuTrigger.setAttribute('aria-expanded', 'false');
    els.nav.inert = false;
    els.nav.setAttribute('aria-hidden', 'false');
    els.backdrop.hidden = true;
  } else if (!state.navOpen) {
    els.nav.inert = true;
    els.nav.setAttribute('aria-hidden', 'true');
    els.backdrop.hidden = true;
  }
}

function openNavigation() {
  if (desktopNavigation.matches || state.navOpen) return;
  state.lastNavFocus = els.menuTrigger;
  state.navOpen = true;
  els.nav.inert = false;
  els.nav.setAttribute('aria-hidden', 'false');
  els.menuTrigger.setAttribute('aria-expanded', 'true');
  els.backdrop.hidden = false;
  els.body.classList.add('nav-open', 'no-scroll');
  requestAnimationFrame(() => els.drawerClose.focus());
  announce(t('menuOpened'));
}

function closeNavigation({ restoreFocus = true } = {}) {
  if (desktopNavigation.matches) return;
  const wasOpen = state.navOpen;
  state.navOpen = false;
  els.body.classList.remove('nav-open', 'no-scroll');
  els.menuTrigger.setAttribute('aria-expanded', 'false');
  els.nav.inert = true;
  els.nav.setAttribute('aria-hidden', 'true');
  els.backdrop.hidden = true;
  if (wasOpen && restoreFocus) (state.lastNavFocus || els.menuTrigger).focus();
  if (wasOpen) announce(t('menuClosed'));
}

function trapNavigationFocus(event) {
  if (!state.navOpen || event.key !== 'Tab') return;
  const focusable = getFocusable(els.nav);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function sanitizeDocPath(value) {
  if (!value) return null;
  let decoded;
  try { decoded = decodeURIComponent(String(value)); } catch { return null; }
  if (!decoded || decoded.includes('\\') || decoded.startsWith('/') || /^[a-z][a-z\d+.-]*:/i.test(decoded)) return null;
  const parts = [];
  for (const part of decoded.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (!parts.length) return null;
      parts.pop();
    } else {
      parts.push(part);
    }
  }
  const clean = parts.join('/');
  return clean.endsWith('.md') ? clean : null;
}

function resolveRelativePath(base, target) {
  if (!target || target.startsWith('/') || target.includes('\\')) return null;
  const parts = base.split('/').slice(0, -1);
  for (const part of target.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (!parts.length) return null;
      parts.pop();
    } else {
      parts.push(part);
    }
  }
  return parts.join('/');
}

function migrateLegacyRoute() {
  if (new URLSearchParams(location.search).has('doc')) return;
  const match = location.hash.match(/^#doc=(.+)$/);
  if (!match) return;
  const path = sanitizeDocPath(match[1]);
  if (!path) return;
  const url = new URL(location.href);
  url.hash = '';
  url.searchParams.delete('view');
  url.searchParams.set('doc', path);
  url.searchParams.set('lang', preferredLocaleForDocument(path) || state.uiLocale);
  history.replaceState(null, '', url);
}

function currentFilters() {
  const params = new URLSearchParams(location.search);
  return Object.fromEntries(FILTER_KEYS.map(key => [key, params.get(key) || '']));
}

function parseRoute() {
  const params = new URLSearchParams(location.search);
  const requested = sanitizeDocPath(params.get('doc'));
  const path = TIP_ALIASES[requested] || requested;
  if (path) return { view: 'reader', path, section: decodeURIComponent(location.hash.slice(1) || '') };
  return { view: 'library', filters: currentFilters(), focusSearch: params.get('focus') === 'search' };
}

function buildLibraryHref(locale = state.uiLocale, filters = {}) {
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set('view', 'library');
  url.searchParams.set('lang', locale);
  for (const key of FILTER_KEYS) {
    if (filters[key]) url.searchParams.set(key, filters[key]);
  }
  return `${url.pathname}${url.search}`;
}

function buildDocHref(path, { locale = null, fragment = '' } = {}) {
  const safePath = sanitizeDocPath(path);
  if (!safePath) return buildLibraryHref(state.uiLocale);
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set('doc', safePath);
  url.searchParams.set('lang', locale || preferredLocaleForDocument(safePath) || state.uiLocale);
  if (fragment) url.hash = encodeURIComponent(fragment).replaceAll('%2F', '/');
  return `${url.pathname}${url.search}${url.hash}`;
}

function navigate(href, { replace = false, focusMain = false, focusSearch = false } = {}) {
  const url = new URL(href, location.href);
  if (url.origin !== location.origin) return;
  state.focusMainAfterRoute = focusMain;
  state.focusSearchAfterRoute = focusSearch;
  if (replace) history.replaceState(null, '', url);
  else history.pushState(null, '', url);
  renderRoute();
}

function navigateSection(section) {
  if (!state.currentDocPath || !section) return;
  const href = buildDocHref(state.currentDocPath, { locale: state.uiLocale, fragment: section });
  history.pushState(null, '', href);
  state.route = parseRoute();
  state.scrollHashEnabled = false;
  scrollToSection(section, { focus: true });
  setTimeout(() => { state.scrollHashEnabled = true; }, 300);
}

function updateActiveNavigation() {
  document.querySelectorAll('.site-navigation a[aria-current]').forEach(link => link.removeAttribute('aria-current'));
  const selector = state.route.view === 'library'
    ? '.site-navigation [data-route-view="library"]'
    : `.site-navigation [data-doc="${CSS.escape(state.route.path)}"]`;
  document.querySelector(selector)?.setAttribute('aria-current', 'page');
}

function updateHeaderContext() {
  if (state.route.view === 'library') {
    els.headerContextType.textContent = t('library');
    els.headerContextTitle.textContent = 'Cheaper CLI Sessions';
    return;
  }
  const info = documentInfo(state.route.path);
  els.headerContextType.textContent = typeLabel(info.type);
  els.headerContextTitle.textContent = state.currentTitle || info.label;
}

function documentInfo(path) {
  if (path.startsWith('tips/')) {
    const id = path.split('/').at(-1).replace(/\.md$/, '');
    const finding = state.findingsById.get(id);
    return {
      type: 'tip',
      language: state.uiLocale,
      label: finding?.[state.uiLocale === 'cs' ? 'title_cs' : 'title_en'] || id,
    };
  }
  return DOCUMENTS.get(path) || { type: 'project', language: state.uiLocale, label: path };
}

function typeLabel(type) {
  return type === 'guide' ? t('guide') : type === 'tip' ? t('tip') : type === 'evidence' ? t('evidenceDocument') : t('projectDocument');
}

async function loadTools() {
  const response = await fetch('research/tools.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  state.tools = await response.json();
  for (const tool of state.tools) TOOL_LABELS[tool.id] = tool.label;
}

function renderToolOverview() {
  const cs = state.uiLocale === 'cs';
  els.toolOverview.innerHTML = state.tools.filter(tool => tool.docs).map(tool => `<li>
      <h4>${escapeHtml(tool.label)}</h4>
      <dl>
        <dt>${escapeHtml(t('toolInstall'))}</dt><dd><code>${escapeHtml((cs && tool.install_cs) || tool.install)}</code></dd>
        <dt>${escapeHtml(t('toolBilling'))}</dt><dd>${escapeHtml(cs ? tool.billing_cs : tool.billing_en)}</dd>
        <dt>${escapeHtml(t('toolUsage'))}</dt><dd>${escapeHtml(cs ? tool.usage_cs : tool.usage_en)}</dd>
        <dt>${escapeHtml(t('toolChecked'))}</dt><dd>${escapeHtml(tool.checked)} · <a href="${escapeHtml(tool.docs)}" rel="noopener" target="_blank">${escapeHtml(t('toolDocs'))}</a></dd>
      </dl>
    </li>`).join('');
}

async function loadFindings() {
  try {
    await loadTools();
    const response = await fetch('research/findings.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('findings.json is not an array');
    const ids = new Set();
    for (const finding of data) {
      if (!finding?.id || ids.has(finding.id)) throw new Error(`Invalid or duplicate finding ID: ${finding?.id || '(missing)'}`);
      ids.add(finding.id);
    }
    state.findings = data;
    state.findingsById = new Map(data.map(finding => [finding.id, finding]));
    state.findingsError = null;
    populateFilterOptions();
    updateFindingCounts();
    await loadStartHere();
  } catch (error) {
    state.findingsError = error;
    state.findings = [];
    state.findingsById.clear();
  }
}

function updateFindingCounts() {
  const total = state.findings.length;
  const verified = state.findings.filter(item => item.evidence_tier === 'VERIFIED').length;
  const fresh = state.findings.filter(item => item.added_in === '2.2').length;
  for (const [selector, value] of [
    ['#nav-tip-count', total], ['#summary-total', total], ['#summary-verified', verified],
    ['#summary-new', fresh], ['#library-count-heading', total], ['#hero-total', total],
    ['#hero-verified', verified], ['#hero-new', fresh],
  ]) document.querySelector(selector).textContent = value;
}

// The five steps per tool live in START_HERE_CS.md; the block only mirrors them.
async function loadStartHere() {
  try {
    const response = await fetch('START_HERE_CS.md', { cache: 'no-cache' });
    if (!response.ok) return;
    const groups = [];
    let current = null;
    for (const line of (await response.text()).split('\n')) {
      if (line.startsWith('## ')) { if (groups.length) break; continue; }
      if (line.startsWith('### ')) { current = { name: line.slice(4).trim(), ids: [] }; groups.push(current); continue; }
      const id = current && line.match(/^\d+\..*\(tips\/([a-z0-9.-]+)\.md\)/)?.[1];
      if (id && state.findingsById.has(id)) current.ids.push(id);
    }
    state.startGroups = groups.filter(group => group.ids.length);
  } catch { state.startGroups = []; }
}

function renderStartHere() {
  const groups = state.startGroups || [];
  els.startHere.hidden = !groups.length;
  const path = state.uiLocale === 'cs' ? 'START_HERE_CS.md' : 'START_HERE_EN.md';
  els.startMore.dataset.doc = path;
  els.startMore.href = buildDocHref(path, { locale: state.uiLocale });
  if (!groups.length || els.startGrid.dataset.locale === state.uiLocale) return;
  els.startGrid.dataset.locale = state.uiLocale;
  els.startGrid.innerHTML = groups.map(group => `<details class="start-card"${wideStart.matches ? ' open' : ''}>
    <summary>${escapeHtml(group.name)}</summary>
    <ol>${group.ids.map(id => {
      const finding = state.findingsById.get(id);
      const title = finding[state.uiLocale === 'cs' ? 'title_cs' : 'title_en'] || id;
      return `<li><a href="${escapeHtml(buildDocHref(`tips/${id}.md`, { locale: state.uiLocale }))}" data-doc="tips/${escapeHtml(id)}.md">${escapeHtml(title)}</a></li>`;
    }).join('')}</ol>
  </details>`).join('');
}

function fillSelect(control, emptyLabel, values, labelFor) {
  const selected = control.value;
  const first = emptyLabel ? `<option value="">${escapeHtml(emptyLabel)}</option>` : '';
  control.innerHTML = first + values.map(([value, label = labelFor(value)]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join('');
  control.value = selected;
  if (control.selectedIndex < 0) control.selectedIndex = 0;
}

function populateFilterOptions() {
  const unique = list => [...new Set(list.filter(Boolean))].sort().map(value => [value]);
  fillSelect(els.category, t('allCategories'), unique(state.findings.map(item => item.category)), categoryLabel);
  fillSelect(els.evidence, t('allEvidence'), unique(state.findings.map(item => item.evidence_tier)), valueLabel);
  fillSelect(els.impact, t('allImpacts'), ['high', 'medium', 'low'].map(value => [value]), value => t(`impact_${value}`));
  fillSelect(els.situation, t('allSituations'), unique(state.findings.flatMap(item => item.situations || [])), value => t(`situation_${value}`));
  // The default order has an empty value so it never shows up in the URL.
  fillSelect(els.sort, '', [['', t('sort_impact')], ['verified', t('sort_verified')], ['effort', t('sort_effort')]]);
  const count = id => state.findings.filter(item => !id || item.tool === id).length;
  const label = tool => (tool.id === 'cross-tool' ? t('toolCross') : tool.label);
  const options = [['', `${t('toolAll')} (${count('')})`], ...state.tools.map(tool => [tool.id, `${label(tool)} (${count(tool.id)})`])];
  fillSelect(els.tool, '', options);
  renderToolOverview();
}

function syncFilterControls(filters) {
  if (els.query.value.trim() !== filters.q) els.query.value = filters.q;
  for (const key of ['tool', 'category', 'evidence', 'impact', 'situation', 'sort']) els[key].value = filters[key];
  if (['category', 'evidence', 'impact', 'situation', 'sort'].some(key => filters[key])) els.moreFilters.open = true;
  els.clearFilters.disabled = !Object.values(filters).some(Boolean);
}

function findingMatches(finding, filters) {
  if (filters.tool && finding.tool !== filters.tool) return false;
  if (filters.category && finding.category !== filters.category) return false;
  if (filters.evidence && finding.evidence_tier !== filters.evidence) return false;
  if (filters.impact && finding.impact !== filters.impact) return false;
  if (filters.situation && !finding.situations?.includes(filters.situation)) return false;
  const words = searchWords(filters.q);
  if (!words.length) return true;
  let haystack = haystacks.get(finding);
  if (haystack === undefined) {
    haystack = foldText([
      finding.id, finding.title_cs, finding.title_en, finding.one_liner_cs, finding.one_liner_en,
      finding.tool, TOOL_LABELS[finding.tool], finding.category, finding.evidence_tier, finding.copy_paste,
      finding.problem, ...[finding.how_to].flat(),
      finding.problem_cs, ...[finding.how_to_cs].flat(),
    ].filter(Boolean).join(' '));
    haystacks.set(finding, haystack);
  }
  return words.every(word => haystack.includes(word));
}

function sortFindings(list, order) {
  const checked = item => item.applies_to?.verified_on || '';
  const impact = item => IMPACT_ORDER[item.impact] ?? 1;
  return [...list].sort((a, b) => {
    if (order === 'verified') return checked(b).localeCompare(checked(a)) || impact(a) - impact(b);
    if (order === 'effort') return (a.effort_minutes ?? 999) - (b.effort_minutes ?? 999) || impact(a) - impact(b);
    return impact(a) - impact(b) || checked(b).localeCompare(checked(a));
  });
}

function isStale(date) {
  return Boolean(date) && (Date.now() - Date.parse(date)) / 86400000 > STALE_AFTER_DAYS;
}

function formatDate(value) {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? value
    : new Intl.DateTimeFormat(state.uiLocale === 'cs' ? 'cs-CZ' : 'en-GB', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(date);
}

function evidenceClass(tier) {
  return tier === 'VERIFIED' ? 'evidence-verified' : tier === 'REPORTED' ? 'evidence-reported' : 'evidence-unverified';
}

function formatEffort(minutes) {
  if (!Number.isFinite(minutes)) return '';
  return `${minutes} min`;
}

function renderFindingRow(finding, words = []) {
  const title = finding[state.uiLocale === 'cs' ? 'title_cs' : 'title_en'] || finding.title_en || finding.id;
  const description = finding[state.uiLocale === 'cs' ? 'one_liner_cs' : 'one_liner_en'] || finding.problem || '';
  const href = buildDocHref(`tips/${finding.id}.md`, { locale: state.uiLocale });
  const tool = TOOL_LABELS[finding.tool] || finding.tool;
  const effort = formatEffort(finding.effort_minutes);
  const checked = finding.applies_to?.verified_on;
  const versions = versionsLabel(finding);
  const id = escapeHtml(finding.id);
  const action = (name, label) => `<button class="control row-action" type="button" data-row-action="${name}" data-id="${id}" aria-label="${escapeHtml(`${label}: ${title}`)}">${escapeHtml(label)}</button>`;
  return `<li class="tip-result" data-id="${id}">
    <a class="tip-result-link" href="${escapeHtml(href)}" data-doc="tips/${id}.md">
      <span class="tip-result-meta"><span>${escapeHtml(tool)}</span><span aria-hidden="true">·</span><span>${escapeHtml(categoryLabel(finding.category))}</span><span aria-hidden="true">·</span><span>${escapeHtml(t(`impact_${finding.impact || 'medium'}`))}</span></span>
      <strong class="tip-result-title">${highlight(title, words)}</strong>
      <span class="tip-result-description">${highlight(description, words)}</span>
    </a>
    <div class="tip-result-aside">
      <span class="evidence-badge ${evidenceClass(finding.evidence_tier)}">${escapeHtml(valueLabel(finding.evidence_tier))}</span>
      ${checked ? `<span class="tip-checked">${escapeHtml(t('checkedOn', { date: formatDate(checked) }))}</span>` : ''}
      ${versions ? `<span class="tip-checked">${escapeHtml(t('versions', { value: versions }))}</span>` : ''}
      ${isStale(checked) ? `<span class="tip-stale">${escapeHtml(t('stale'))}</span>` : ''}
      <span>${escapeHtml([effort && t('effortIn', { value: effort }), finding.risk && t('riskIn', { value: valueLabel(finding.risk) })].filter(Boolean).join(' · '))}</span>
    </div>
    <div class="tip-result-actions">${finding.copy_paste ? action('command', t('copyCommand')) : ''}${action('link', t('copyLink'))}</div>
  </li>`;
}

async function handleRowAction(button) {
  const finding = state.findingsById.get(button.dataset.id);
  if (!finding) return;
  const isLink = button.dataset.rowAction === 'link';
  const value = isLink
    ? new URL(buildDocHref(`tips/${finding.id}.md`, { locale: state.uiLocale }), location.href).href
    : finding.copy_paste;
  try {
    await copyText(value);
    button.style.minWidth = `${button.getBoundingClientRect().width}px`; // the shorter label must not move its neighbour
    button.dataset.state = 'copied';
    button.textContent = t('copied');
    announce(t(isLink ? 'linkCopied' : 'commandCopied'));
  } catch {
    button.textContent = t('copyFailed');
    announce(t(isLink ? 'linkCopyFailed' : 'copyFailed'));
  }
  clearTimeout(button.resetTimer);
  button.resetTimer = setTimeout(() => {
    delete button.dataset.state;
    button.style.minWidth = '';
    button.textContent = t(isLink ? 'copyLink' : 'copyCommand');
  }, 1600);
}

// Motion only decorates finished content: nothing is hidden while it waits for an animation.
function rowsInView() {
  const rows = [];
  for (const row of els.results.querySelectorAll('.tip-result')) {
    const { top, bottom } = row.getBoundingClientRect();
    if (top > innerHeight) break;
    if (bottom > 0) rows.push({ row, top });
  }
  return rows;
}

function visibleRowTops() {
  return new Map(reducedMotion.matches ? [] : rowsInView().map(({ row, top }) => [row.dataset.id, top]));
}

function animateRows(before) {
  if (reducedMotion.matches) return;
  for (const { row, top } of rowsInView()) {
    const from = before.get(row.dataset.id);
    if (from === undefined) row.animate([{ opacity: .15, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: EASE_OUT });
    else if (Math.abs(from - top) > 1) row.animate([{ transform: `translateY(${from - top}px)` }, { transform: 'none' }], { duration: 360, easing: EASE_OUT });
  }
}

// Sections rise once, when their top edge first scrolls in. What is on screen at load stays still.
const revealed = new WeakSet();
const revealObserver = new IntersectionObserver(entries => {
  let order = 0;
  for (const { target, isIntersecting, boundingClientRect } of entries) {
    const firstCheck = !revealed.has(target);
    revealed.add(target);
    if (!isIntersecting) continue;
    revealObserver.unobserve(target);
    if (firstCheck || reducedMotion.matches || boundingClientRect.top < innerHeight / 2) continue;
    target.animate([{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 70 * order++, easing: EASE_OUT, fill: 'backwards' });
  }
});

function observeSections() {
  for (const element of document.querySelectorAll('.start-here > :is(h2, .eyebrow), .start-card, .section-heading-row, .filter-panel, .guide-link, .methodology-note, .soundtrack-note')) {
    if (!revealed.has(element)) revealObserver.observe(element);
  }
}

// Hero illustration: a context window filled by a whole repository, then by a targeted search.
let contextTimers = [];

function setContextMode(mode) {
  els.contextDemo.dataset.mode = mode;
  for (const button of els.contextDemo.querySelectorAll('[data-context-mode]')) button.setAttribute('aria-pressed', String(button.dataset.contextMode === mode));
  for (const line of els.contextDemo.querySelectorAll('[data-log]')) line.setAttribute('aria-hidden', String(line.dataset.log !== mode));
}

function stopContextIntro() {
  contextTimers.forEach(clearTimeout);
  contextTimers = [];
}

function setupContextDemo() {
  els.contextDemo.addEventListener('click', event => {
    const mode = event.target.closest('[data-context-mode]')?.dataset.contextMode;
    if (!mode) return;
    stopContextIntro();
    setContextMode(mode);
  });
  // Plays once, under five seconds, and only while it is on screen.
  const intro = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    intro.disconnect();
    if (reducedMotion.matches) return;
    contextTimers = [setTimeout(setContextMode, 500, 'wide'), setTimeout(setContextMode, 3300, 'focused')];
  }, { threshold: .6 });
  intro.observe(els.contextDemo);
  els.contextDemo.addEventListener('focusin', stopContextIntro);
}

function renderLibrary({ animate = false } = {}) {
  const filters = currentFilters();
  syncFilterControls(filters);
  renderStartHere();
  observeSections();
  if (state.findingsError) {
    els.results.setAttribute('aria-busy', 'false');
    els.resultSummary.textContent = t('findingsUnavailable');
    els.results.innerHTML = `<li class="result-error" role="alert"><h3>${escapeHtml(t('findingsUnavailable'))}</h3><p>${escapeHtml(String(state.findingsError.message || state.findingsError))}</p><button class="control" type="button" data-action="retry-findings">${escapeHtml(t('retry'))}</button></li>`;
    return;
  }

  const filtered = sortFindings(state.findings.filter(finding => findingMatches(finding, filters)), filters.sort);
  els.results.setAttribute('aria-busy', 'false');
  els.resultSummary.textContent = t('resultOf', { shown: filtered.length, total: state.findings.length });
  els.clearFilters.disabled = !Object.values(filters).some(Boolean);

  if (!filtered.length) {
    els.results.innerHTML = `<li class="result-empty"><h3>${escapeHtml(t('noResults'))}</h3><p>${escapeHtml(t('noResultsBody'))}</p><button class="control" type="button" data-action="clear-filters">${escapeHtml(t('clearFilters'))}</button></li>`;
  } else {
    const words = searchWords(filters.q);
    const before = visibleRowTops();
    els.results.innerHTML = filtered.map(finding => renderFindingRow(finding, words)).join('');
    if (animate) animateRows(before);
  }

  clearTimeout(state.filterAnnouncementTimer);
  state.filterAnnouncementTimer = setTimeout(() => {
    announce(t('filterCount', { shown: filtered.length, total: state.findings.length }));
  }, 180);
}

function updateFilterUrl() {
  const url = new URL(location.href);
  url.searchParams.delete('doc');
  url.searchParams.set('view', 'library');
  url.searchParams.set('lang', state.uiLocale);
  url.searchParams.delete('focus');
  const values = {
    q: els.query.value.trim(),
    ...Object.fromEntries(['tool', 'category', 'evidence', 'impact', 'situation', 'sort'].map(key => [key, els[key].value])),
  };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null, '', url);
  state.route = parseRoute();
  renderLibrary({ animate: true });
}

function clearFilters({ focus = true } = {}) {
  els.query.value = '';
  for (const key of ['tool', 'category', 'evidence', 'impact', 'situation', 'sort']) els[key].value = '';
  updateFilterUrl();
  if (focus) els.query.focus();
}

class Slugger {
  constructor() { this.used = new Map(); }
  slug(value) {
    const base = String(value)
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .replace(/[`*_~]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section';
    const count = this.used.get(base) || 0;
    this.used.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  }
}

function parseFrontMatter(markdown) {
  const normalized = markdown.replace(/\r/g, '');
  if (!normalized.startsWith('---\n')) return { metadata: null, body: normalized };
  const end = normalized.indexOf('\n---\n', 4);
  if (end < 0) throw new Error('Unclosed frontmatter block');
  const raw = normalized.slice(4, end);
  const metadata = {};
  for (const line of raw.split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const separator = line.indexOf(':');
    if (separator < 1) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    metadata[key] = value;
  }
  return { metadata, body: normalized.slice(end + 5) };
}

function splitTableRow(line) {
  let value = line.trim();
  if (value.startsWith('|')) value = value.slice(1);
  if (value.endsWith('|') && !value.endsWith('\\|')) value = value.slice(0, -1);
  const cells = [];
  let cell = '';
  let escaped = false;
  for (const char of value) {
    if (escaped) {
      cell += char;
      escaped = false;
    } else if (char === '\\') {
      escaped = true;
    } else if (char === '|') {
      cells.push(cell.trim());
      cell = '';
    } else {
      cell += char;
    }
  }
  cells.push(cell.trim());
  return cells;
}

function extractMarkdownLinks(text, createToken) {
  let output = '';
  let cursor = 0;
  while (cursor < text.length) {
    const open = text.indexOf('[', cursor);
    if (open < 0) { output += text.slice(cursor); break; }
    output += text.slice(cursor, open);
    const close = text.indexOf(']', open + 1);
    if (close < 0 || text[close + 1] !== '(') {
      output += text[open];
      cursor = open + 1;
      continue;
    }
    let depth = 1;
    let end = close + 2;
    let escaped = false;
    for (; end < text.length; end++) {
      const char = text[end];
      if (escaped) { escaped = false; continue; }
      if (char === '\\') { escaped = true; continue; }
      if (char === '(') depth++;
      if (char === ')' && --depth === 0) break;
    }
    if (depth !== 0) {
      output += text[open];
      cursor = open + 1;
      continue;
    }
    const label = text.slice(open + 1, close);
    const destination = text.slice(close + 2, end).trim();
    output += createToken(label, destination);
    cursor = end + 1;
  }
  return output;
}

function cleanDestination(destination) {
  let value = destination.trim();
  const titled = value.match(/^(<[^>]+>|\S+)\s+["'][^"']*["']$/);
  if (titled) value = titled[1];
  if (value.startsWith('<') && value.endsWith('>')) value = value.slice(1, -1);
  return value;
}

function renderLink(label, destination, base) {
  const labelHtml = escapeHtml(label);
  const raw = cleanDestination(destination);
  if (!raw) return labelHtml;

  if (raw.startsWith('#')) {
    const section = raw.slice(1);
    const href = buildDocHref(base, { locale: state.uiLocale, fragment: section });
    return `<a href="${escapeHtml(href)}" data-section="${escapeHtml(section)}">${labelHtml}</a>`;
  }

  const scheme = raw.match(/^([a-z][a-z\d+.-]*):/i)?.[1]?.toLowerCase();
  if (scheme) {
    if (scheme === 'http' || scheme === 'https') {
      let url;
      try { url = new URL(raw); } catch { return `<span class="unsafe-link">${labelHtml}</span>`; }
      return `<a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${labelHtml}<svg class="external-mark" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg><span class="sr-only">: ${escapeHtml(t('opensNewTab'))}</span></a>`;
    }
    if (scheme === 'mailto') return `<a href="${escapeHtml(raw)}">${labelHtml}</a>`;
    return `<span class="unsafe-link" title="Blocked unsafe link scheme">${labelHtml}</span>`;
  }

  const hashIndex = raw.indexOf('#');
  const rawPath = hashIndex >= 0 ? raw.slice(0, hashIndex) : raw;
  const fragment = hashIndex >= 0 ? raw.slice(hashIndex + 1) : '';
  const resolved = resolveRelativePath(base, rawPath);
  if (!resolved) return `<span class="unsafe-link">${labelHtml}</span>`;
  if (resolved.endsWith('.md')) {
    const path = sanitizeDocPath(resolved);
    if (!path) return `<span class="unsafe-link">${labelHtml}</span>`;
    const href = buildDocHref(path, { locale: preferredLocaleForDocument(path) || state.uiLocale, fragment });
    return `<a href="${escapeHtml(href)}" data-doc="${escapeHtml(path)}"${fragment ? ` data-target-section="${escapeHtml(fragment)}"` : ''}>${labelHtml}</a>`;
  }
  const safeResource = resolved.split('/').map(encodeURIComponent).join('/');
  const href = fragment ? `${safeResource}#${encodeURIComponent(fragment)}` : safeResource;
  return `<a href="${escapeHtml(href)}">${labelHtml}</a>`;
}

function inlineMarkdown(text, base) {
  const tokens = [];
  const token = html => {
    tokens.push(html);
    return `\u0000TOKEN${tokens.length - 1}\u0000`;
  };
  let value = String(text).replace(/`([^`\n]+)`/g, (_, code) => token(`<code>${escapeHtml(code)}</code>`));
  value = extractMarkdownLinks(value, (label, destination) => token(renderLink(label, destination, base)));
  value = escapeHtml(value);
  value = value.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  value = value.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  // Tokens can nest (a code span inside a link label), so resolve them recursively.
  const resolveTokens = html => html.replace(/\u0000TOKEN(\d+)\u0000/g, (_, index) => resolveTokens(tokens[Number(index)]));
  return resolveTokens(value);
}

function stripInlineMarkdown(value) {
  return String(value)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .trim();
}

function renderMarkdown(markdown, base, { tipMode = false, skipFirstH1 = false } = {}) {
  const lines = markdown.replace(/\r/g, '').split('\n');
  const output = [];
  const headings = [];
  const slugger = new Slugger();
  let index = 0;
  let paragraph = [];
  let list = null;
  let skippedH1 = false;
  let lastHeading = '';
  let codeIndex = 0;
  let tableIndex = 0;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    output.push(`<p>${inlineMarkdown(paragraph.join(' '), base)}</p>`);
    paragraph = [];
  };
  const closeList = () => {
    if (!list) return;
    output.push(`</${list}>`);
    list = null;
  };
  const flush = () => { flushParagraph(); closeList(); };
  const headingHtml = (level, rawLabel, attributes = '', anchorLabel = rawLabel) => {
    const text = stripInlineMarkdown(rawLabel);
    const id = slugger.slug(stripInlineMarkdown(anchorLabel));
    headings.push({ level, text, id });
    lastHeading = text;
    const anchor = level > 1 ? `<a class="heading-anchor" href="${escapeHtml(buildDocHref(base, { locale: state.uiLocale, fragment: id }))}" data-section="${escapeHtml(id)}" aria-label="${escapeHtml(t('sectionLink', { title: text }))}">#</a>` : '';
    return `<h${level} id="${escapeHtml(id)}"${attributes}>${inlineMarkdown(rawLabel, base)}${anchor}</h${level}>`;
  };

  while (index < lines.length) {
    const line = lines[index];

    if (/^```/.test(line)) {
      flush();
      const language = line.slice(3).trim() || 'text';
      const code = [];
      index++;
      while (index < lines.length && !/^```/.test(lines[index])) code.push(lines[index++]);
      if (index < lines.length) index++;
      const id = `code-${++codeIndex}`;
      output.push(`<figure class="code-wrap wide-content" data-code-block>
        <figcaption class="code-header"><span>${escapeHtml(language === 'text' ? t('codeBlock') : t('codeLanguage', { language }))}</span><button class="copy-code" type="button" data-copy-code aria-controls="${id}" data-state="default">${escapeHtml(t('copy'))}</button></figcaption>
        <pre id="${id}" tabindex="0"><code data-language="${escapeHtml(language)}">${escapeHtml(code.join('\n'))}</code></pre>
      </figure>`);
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flush();
      const level = heading[1].length;
      if (tipMode && skipFirstH1 && level === 1 && !skippedH1) {
        skippedH1 = true;
        index++;
        continue;
      }
      output.push(headingHtml(level, heading[2]));
      index++;
      continue;
    }

    if (tipMode) {
      const labeled = line.match(/^\*\*([^*]+)\*\*\s*(?:—|-|:)\s*(.+)$/);
      const standalone = line.match(/^\*\*([^*]+)\*\*\s*$/);
      const label = labeled?.[1] || standalone?.[1];
      if (label && (TIP_SECTION_LABELS.has(label) || TIP_SECTION_IDS.has(label))) {
        flush();
        const languageAttribute = label === 'In Czech' ? ' lang="en"' : '';
        output.push(headingHtml(2, label, languageAttribute, TIP_SECTION_IDS.get(label) || label));
        if (labeled?.[2]) output.push(`<p${label === 'In Czech' ? ' lang="cs"' : ''}>${inlineMarkdown(labeled[2], base)}</p>`);
        index++;
        continue;
      }
    }

    if (line.includes('|') && index + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[index + 1])) {
      flush();
      const header = splitTableRow(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes('|') && lines[index].trim()) rows.push(splitTableRow(lines[index++]));
      const tableTitle = lastHeading || t('dataTable');
      const captionId = `table-caption-${++tableIndex}`;
      output.push(`<figure class="table-figure wide-content">
        <figcaption id="${captionId}">${escapeHtml(tableTitle)}: ${escapeHtml(t('dataTable'))}</figcaption>
        <div class="table-wrap" data-table-wrap aria-labelledby="${captionId}">
          <table><caption class="sr-only">${escapeHtml(tableTitle)}</caption><thead><tr>${header.map(cell => `<th scope="col">${inlineMarkdown(cell, base)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${header.map((_, cellIndex) => `<td>${inlineMarkdown(row[cellIndex] || '', base)}</td>`).join('')}</tr>`).join('')}</tbody></table>
        </div>
      </figure>`);
      continue;
    }

    const unordered = line.match(/^\s*[-*+]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      const type = unordered ? 'ul' : 'ol';
      if (list !== type) { closeList(); output.push(`<${type}>`); list = type; }
      output.push(`<li>${inlineMarkdown((unordered || ordered)[1], base)}</li>`);
      index++;
      continue;
    }

    if (/^>\s?/.test(line)) {
      flush();
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) quote.push(lines[index++].replace(/^>\s?/, ''));
      output.push(`<blockquote>${quoteHtml(quote, base)}</blockquote>`);
      continue;
    }

    if (/^\s*(---+|___+|\*\*\*+)\s*$/.test(line)) {
      flush();
      output.push('<hr>');
      index++;
      continue;
    }

    if (!line.trim()) {
      flush();
      index++;
      continue;
    }

    paragraph.push(line.trim());
    index++;
  }

  flush();
  return { html: output.join('\n'), headings, title: headings.find(heading => heading.level === 1)?.text || '' };
}

/* Quoted blocks keep their paragraphs and bullet lists. */
function quoteHtml(lines, base) {
  const out = [];
  let text = [];
  let items = [];
  const flush = () => {
    if (text.length) out.push(`<p>${inlineMarkdown(text.join(' '), base)}</p>`);
    if (items.length) out.push(`<ul>${items.map(item => `<li>${inlineMarkdown(item, base)}</li>`).join('')}</ul>`);
    text = [];
    items = [];
  };
  for (const line of lines) {
    const item = line.match(/^\s*[-*+]\s+(.+)$/);
    if (item) {
      if (text.length) flush();
      items.push(item[1]);
    } else if (!line.trim()) {
      flush();
    } else {
      if (items.length) flush();
      text.push(line.trim());
    }
  }
  flush();
  return out.join('');
}

function tipHeader(metadata, finding, fallbackTitle) {
  const localeTitle = finding?.[state.uiLocale === 'cs' ? 'title_cs' : 'title_en'];
  const title = localeTitle || fallbackTitle || metadata.id || t('tip');
  const evidence = finding?.evidence_tier || metadata.evidence || 'UNVERIFIED';
  const explanationKey = evidence === 'VERIFIED' ? 'verifiedExplanation' : evidence === 'REPORTED' ? 'reportedExplanation' : 'unverifiedExplanation';
  const applies = versionsLabel(finding) || metadata.applies_from || 'N/A';
  const verified = metadata.verified || finding?.applies_to?.verified_on || 'N/A';
  const effort = metadata.effort || formatEffort(finding?.effort_minutes) || 'N/A';
  const savings = metadata.savings || finding?.savings?.type || 'N/A';
  const risk = metadata.risk || finding?.risk || 'N/A';
  const tool = TOOL_LABELS[metadata.tool || finding?.tool] || metadata.tool || finding?.tool || 'N/A';
  const category = categoryLabel(metadata.category || finding?.category || '');
  const items = [
    [t('stableId'), metadata.id || finding?.id || 'N/A'],
    [t('tool'), tool],
    [t('category'), category || 'N/A'],
    [t('appliesFrom'), applies],
    [t('verifiedOn'), verified],
    [t('effort'), effort],
    [t('savings'), valueLabel(savings)],
    [t('risk'), valueLabel(risk)],
  ];
  return {
    title,
    html: `<header class="tip-header" lang="${state.uiLocale}">
      <p class="tip-breadcrumb"><span>${escapeHtml(tool)}</span><span aria-hidden="true">/</span><span>${escapeHtml(category)}</span></p>
      <h1>${escapeHtml(title)}</h1>
      <div class="tip-status-row"><span class="evidence-badge ${evidenceClass(evidence)}">${escapeHtml(valueLabel(evidence))}</span><span class="tip-status-copy">${escapeHtml(t(explanationKey))}</span>${isStale(finding?.applies_to?.verified_on) ? `<span class="tip-status-copy">${escapeHtml(t('stale'))}</span>` : ''}</div>
      <dl class="tip-metadata">${items.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>
    </header>`,
  };
}

function extractFirstH1(body) {
  return stripInlineMarkdown(body.match(/^#\s+(.+)$/m)?.[1] || '');
}

function renderCurrentDocument() {
  if (state.currentRaw == null || !state.currentDocPath) return;
  try {
    const { metadata, body } = parseFrontMatter(state.currentRaw);
    const tipMode = Boolean(metadata?.id || state.currentDocPath.startsWith('tips/'));
    const findingId = metadata?.id || (tipMode ? state.currentDocPath.split('/').at(-1).replace(/\.md$/, '') : null);
    const finding = findingId ? state.findingsById.get(findingId) : null;
    const rendered = renderMarkdown(body, state.currentDocPath, { tipMode, skipFirstH1: tipMode });
    let html = rendered.html;
    let title = rendered.title || documentInfo(state.currentDocPath).label;

    if (tipMode) {
      const header = tipHeader(metadata || { id: findingId }, finding, extractFirstH1(body));
      title = header.title;
      html = `${header.html}${html}`;
    }

    if (!html.trim()) throw new Error('Rendered document is empty');
    state.currentRendered = { ...rendered, title, tipMode };
    state.currentTitle = title;
    state.currentDocumentLanguage = documentLanguage(state.currentDocPath);
    els.content.lang = state.currentDocumentLanguage;
    els.content.innerHTML = html;
    els.content.setAttribute('aria-busy', 'false');
    els.root.lang = state.currentDocumentLanguage;
    els.rawLink.href = documentFile(state.currentDocPath).split('/').map(encodeURIComponent).join('/');
    els.documentType.textContent = typeLabel(documentInfo(state.currentDocPath).type);
    document.title = `${title} · AI HITCH`;
    updateHeaderContext();
    renderToc(rendered.headings);
    requestAnimationFrame(() => {
      updateOverflowRegions();
      const section = state.route.section;
      if (section) scrollToSection(section, { focus: false });
      else window.scrollTo({ top: 0, behavior: 'auto' });
      updateScrollState();
      setTimeout(() => { state.scrollHashEnabled = true; }, 350);
    });
    announce(t('documentLoaded', { title }));
  } catch (error) {
    renderDocumentError(error, state.currentDocPath, 'parse');
  }
}

async function loadDocument(path) {
  const safePath = sanitizeDocPath(path);
  if (!safePath) {
    renderDocumentError(new Error('Unsafe document path'), path, 'parse');
    return;
  }
  state.currentDocPath = safePath;
  state.currentRaw = null;
  state.scrollHashEnabled = false;
  state.activeSection = '';
  els.content.lang = documentLanguage(safePath);
  els.content.setAttribute('aria-busy', 'true');
  els.content.innerHTML = `<div class="document-loading" role="status"><span class="spinner" aria-hidden="true"></span><span>${escapeHtml(t('loadingDocument'))}</span></div>`;
  const file = documentFile(safePath);
  els.rawLink.href = file.split('/').map(encodeURIComponent).join('/');
  renderToc([]);

  const requestId = ++state.requestId;
  state.abortController?.abort();
  state.abortController = new AbortController();

  try {
    let raw = state.docCache.get(file);
    if (raw == null) {
      const response = await fetch(file, { cache: 'no-cache', signal: state.abortController.signal });
      if (!response.ok) {
        const error = new Error(`${response.status} ${response.statusText}`);
        error.status = response.status;
        throw error;
      }
      raw = await response.text();
      state.docCache.set(file, raw);
    }
    if (requestId !== state.requestId) return;
    state.currentRaw = raw;
    renderCurrentDocument();
  } catch (error) {
    if (error.name === 'AbortError' || requestId !== state.requestId) return;
    renderDocumentError(error, safePath, error.status === 404 ? '404' : 'network');
  }
}

function renderDocumentError(error, path, kind) {
  state.currentTitle = t('documentError');
  state.currentRendered = null;
  els.content.setAttribute('aria-busy', 'false');
  els.root.lang = state.uiLocale;
  const message = kind === '404' ? t('notFound') : kind === 'network' ? t('networkError') : t('parseError');
  els.content.innerHTML = `<section class="document-error" role="alert" lang="${state.uiLocale}">
    <h1>${escapeHtml(t('documentError'))}</h1>
    <p>${escapeHtml(message)}</p>
    <div class="document-error-actions"><button class="control" type="button" data-action="retry-document">${escapeHtml(t('retry'))}</button><a class="control" href="${escapeHtml(buildLibraryHref(state.uiLocale))}" data-route-view="library">${escapeHtml(t('backToLibrary'))}</a></div>
    <details><summary>${escapeHtml(t('technicalDetails'))}</summary><p>${escapeHtml(path || '')}<br>${escapeHtml(String(error?.message || error))}</p></details>
  </section>`;
  renderToc([]);
  updateHeaderContext();
  document.title = `${t('documentError')} · AI HITCH`;
  announce(`${t('documentError')}: ${message}`);
}

function renderToc(headings) {
  const sections = headings.filter(heading => heading.level === 2 || heading.level === 3);
  if (!sections.length) {
    els.localToc.hidden = true;
    els.mobileToc.hidden = true;
    els.localTocLinks.innerHTML = '';
    els.mobileTocLinks.innerHTML = '';
    return;
  }
  els.localToc.hidden = false;
  els.mobileToc.hidden = false;
  const html = sections.map(heading => {
    const href = buildDocHref(state.currentDocPath, { locale: state.uiLocale, fragment: heading.id });
    return `<a href="${escapeHtml(href)}" data-section="${escapeHtml(heading.id)}" data-level="${heading.level}">${escapeHtml(heading.text)}</a>`;
  }).join('');
  els.localTocLinks.innerHTML = html;
  els.mobileTocLinks.innerHTML = html;
  els.mobileToc.open = false;
}

function updateOverflowRegions() {
  els.content.querySelectorAll('[data-table-wrap]').forEach(wrapper => {
    const overflow = wrapper.scrollWidth > wrapper.clientWidth + 1;
    wrapper.dataset.overflow = String(overflow);
    if (overflow) {
      wrapper.tabIndex = 0;
      const title = wrapper.closest('figure')?.querySelector('figcaption')?.textContent || t('dataTable');
      wrapper.setAttribute('aria-label', t('scrollableTable', { title }));
    } else {
      wrapper.removeAttribute('tabindex');
      wrapper.removeAttribute('aria-label');
    }
  });
}

function scrollToSection(section, { focus = false } = {}) {
  let decoded;
  try { decoded = decodeURIComponent(section); } catch { decoded = section; }
  const target = document.getElementById(decoded);
  if (!target) return;
  target.scrollIntoView({ block: 'start', behavior: 'auto' });
  if (focus) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
  state.activeSection = decoded;
  updateTocCurrent(decoded);
}

function updateTocCurrent(section) {
  document.querySelectorAll('#local-toc-links a, #mobile-toc-links a').forEach(link => {
    if (link.dataset.section === section) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  const current = state.currentRendered?.headings.find(heading => heading.id === section);
  els.mobileCurrentSection.textContent = current?.text || '';
}

function updateScrollState() {
  state.scrollFrame = 0;
  if (state.route.view !== 'reader' || !state.currentRendered) {
    els.progress.style.transform = 'scaleX(0)';
    return;
  }
  const articleRect = els.content.getBoundingClientRect();
  const headerHeight = els.header.offsetHeight;
  const scrolled = Math.max(0, headerHeight - articleRect.top);
  const range = Math.max(1, articleRect.height - innerHeight + headerHeight);
  els.progress.style.transform = `scaleX(${Math.min(1, scrolled / range)})`;

  const sectionHeadings = state.currentRendered.headings
    .filter(heading => heading.level === 2 || heading.level === 3)
    .map(heading => ({ ...heading, element: document.getElementById(heading.id) }))
    .filter(item => item.element);
  if (!sectionHeadings.length) return;
  let active = sectionHeadings[0];
  const threshold = headerHeight + 88; // jumped-to headings stop 5rem under the header
  for (const heading of sectionHeadings) {
    if (heading.element.getBoundingClientRect().top <= threshold) active = heading;
    else break;
  }
  if (active.id !== state.activeSection) {
    state.activeSection = active.id;
    updateTocCurrent(active.id);
    if (state.scrollHashEnabled && state.route.view === 'reader') {
      const url = new URL(location.href);
      url.hash = active.id;
      history.replaceState(null, '', url);
      state.route = parseRoute();
    }
  }
}

function scheduleScrollUpdate() {
  if (state.scrollFrame) return;
  state.scrollFrame = requestAnimationFrame(updateScrollState);
}

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  if (!copied) throw new Error('Clipboard API unavailable');
}

async function handleCodeCopy(button) {
  const code = button.closest('[data-code-block]')?.querySelector('code')?.textContent;
  if (code == null) return;
  const original = t('copy');
  try {
    await copyText(code);
    button.dataset.state = 'copied';
    button.textContent = t('copied');
    announce(t('copied'));
  } catch {
    button.dataset.state = 'error';
    button.textContent = t('copyFailed');
    announce(t('copyFailed'));
  }
  setTimeout(() => {
    button.dataset.state = 'default';
    button.textContent = original;
  }, 1600);
}

async function copyCurrentSectionLink() {
  const url = new URL(location.href);
  if (state.activeSection) url.hash = state.activeSection;
  try {
    await copyText(url.href);
    announce(t('linkCopied'));
    const label = els.copySectionLink.querySelector('span');
    const original = t('copyLink');
    label.textContent = t('copied');
    setTimeout(() => { label.textContent = original; }, 1500);
  } catch {
    announce(t('linkCopyFailed'));
  }
}

async function renderRoute() {
  state.route = parseRoute();
  const requestedLocale = new URLSearchParams(location.search).get('lang');
  if (requestedLocale === 'cs' || requestedLocale === 'en') state.uiLocale = requestedLocale;
  applyStaticTranslations();
  updateActiveNavigation();
  closeNavigation({ restoreFocus: false });

  if (state.route.view === 'library') {
    els.body.classList.remove('reader-active');
    els.library.hidden = false;
    els.reader.hidden = true;
    els.root.lang = state.uiLocale;
    renderLibrary();
    updateHeaderContext();
    document.title = `${state.uiLocale === 'cs' ? 'Levnější CLI sessions' : 'Cheaper CLI Sessions'} · AI HITCH`;
    if (!state.route.focusSearch && !state.focusSearchAfterRoute) window.scrollTo({ top: 0, behavior: 'auto' });
    if (state.route.focusSearch || state.focusSearchAfterRoute) requestAnimationFrame(() => els.query.focus());
    if (state.focusMainAfterRoute) requestAnimationFrame(() => els.main.focus({ preventScroll: true }));
    announce(t('libraryLoaded', { count: state.findings.length }));
  } else {
    els.body.classList.add('reader-active');
    els.library.hidden = true;
    els.reader.hidden = false;
    state.currentTitle = documentInfo(state.route.path).label;
    updateHeaderContext();
    if (state.focusMainAfterRoute) requestAnimationFrame(() => els.main.focus({ preventScroll: true }));
    await loadDocument(state.route.path);
  }

  state.focusMainAfterRoute = false;
  state.focusSearchAfterRoute = false;
}

function isModifiedClick(event) {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

document.addEventListener('click', event => {
  const codeButton = event.target.closest('[data-copy-code]');
  if (codeButton) { handleCodeCopy(codeButton); return; }

  const rowButton = event.target.closest('[data-row-action]');
  if (rowButton) { handleRowAction(rowButton); return; }

  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'clear-filters') { clearFilters(); return; }
  if (action === 'retry-findings') {
    els.results.setAttribute('aria-busy', 'true');
    els.results.innerHTML = `<li class="result-loading"><span class="loading-line"></span><span class="loading-line short"></span></li>`;
    loadFindings().then(renderLibrary);
    return;
  }
  if (action === 'retry-document' && state.currentDocPath) {
    state.docCache.delete(documentFile(state.currentDocPath));
    loadDocument(state.currentDocPath);
    return;
  }

  const sectionLink = event.target.closest('a[data-section]');
  if (sectionLink && !isModifiedClick(event)) {
    event.preventDefault();
    navigateSection(sectionLink.dataset.section);
    els.mobileToc.open = false;
    return;
  }

  const docLink = event.target.closest('a[data-doc]');
  if (docLink && !isModifiedClick(event)) {
    event.preventDefault();
    const path = sanitizeDocPath(docLink.dataset.doc);
    if (!path) return;
    const targetSection = docLink.dataset.targetSection || '';
    const locale = preferredLocaleForDocument(path) || state.uiLocale;
    navigate(buildDocHref(path, { locale, fragment: targetSection }), { focusMain: true });
    return;
  }

  const libraryLink = event.target.closest('a[data-route-view="library"]');
  if (libraryLink && !isModifiedClick(event)) {
    event.preventDefault();
    const focusSearch = libraryLink.hasAttribute('data-focus-search');
    navigate(buildLibraryHref(state.uiLocale, state.route.view === 'library' ? currentFilters() : {}), { focusMain: !focusSearch, focusSearch });
  }
});

els.menuTrigger.addEventListener('click', () => state.navOpen ? closeNavigation() : openNavigation());
els.drawerClose.addEventListener('click', () => closeNavigation());
els.backdrop.addEventListener('click', () => closeNavigation());
els.themeToggle.addEventListener('click', cycleTheme);
els.copySectionLink.addEventListener('click', copyCurrentSectionLink);
els.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' }));
document.querySelector('.skip-link').addEventListener('click', () => {
  requestAnimationFrame(() => els.main.focus({ preventScroll: true }));
});

document.querySelectorAll('[data-locale]').forEach(button => {
  button.addEventListener('click', () => setUiLocale(button.dataset.locale));
});

els.query.addEventListener('compositionstart', () => { state.isComposingSearch = true; });
els.query.addEventListener('compositionend', () => {
  state.isComposingSearch = false;
  updateFilterUrl();
});
els.query.addEventListener('input', () => {
  if (!state.isComposingSearch) updateFilterUrl();
});
for (const select of [els.tool, els.category, els.evidence, els.impact, els.situation, els.sort]) select.addEventListener('change', updateFilterUrl);
els.filterForm.addEventListener('submit', event => event.preventDefault());
els.clearFilters.addEventListener('click', () => clearFilters());

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && state.navOpen) {
    event.preventDefault();
    closeNavigation();
    return;
  }
  trapNavigationFocus(event);
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
    const editable = event.target.matches('input, textarea, select, [contenteditable="true"]');
    if (!editable) {
      event.preventDefault();
      if (state.route.view === 'library') els.query.focus();
      else navigate(`${buildLibraryHref(state.uiLocale)}&focus=search`, { focusSearch: true });
    }
  }
});

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('resize', () => { syncNavigationMode(); updateOverflowRegions(); scheduleScrollUpdate(); });
window.addEventListener('popstate', renderRoute);
window.addEventListener('hashchange', () => {
  if (state.route.view !== 'reader') return;
  state.route = parseRoute();
  if (state.route.section) scrollToSection(state.route.section, { focus: false });
});

desktopNavigation.addEventListener('change', syncNavigationMode);
systemTheme.addEventListener('change', () => {
  if (els.root.dataset.themePreference === 'system') applyTheme('system');
});

async function init() {
  state.uiLocale = resolveInitialLocale();
  migrateLegacyRoute();
  state.uiLocale = resolveInitialLocale();
  applyTheme(els.root.dataset.themePreference || 'system');
  applyStaticTranslations();
  syncNavigationMode();
  setupContextDemo();
  els.moreFilters.open = wideFilters.matches;
  history.scrollRestoration = 'manual';
  await loadFindings();
  await renderRoute();
}

init();
