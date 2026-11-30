#!/usr/bin/env node
// Repository checks with no dependencies: findings schema, Markdown links,
// no em dash in Czech text, and no personal data or secrets in tracked files.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(repo, 'site');
const errors = [];
const fail = (message) => errors.push(message);
const read = (file) => readFileSync(path.join(repo, file), 'utf8');

const tracked = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: repo, encoding: 'utf8' })
  .split('\n')
  .filter((file) => file && existsSync(path.join(repo, file)));
const textFiles = tracked.filter((file) => /\.(md|json|jsonl|js|mjs|cjs|css|html|py|sh|yml|yaml|txt)$|(^|\/)(LICENSE[^/]*|\.gitignore)$/.test(file));

// 1. findings.json schema and tip cards
const REQUIRED = ['id', 'tool', 'category', 'title_en', 'title_cs', 'one_liner_en', 'one_liner_cs', 'problem', 'mechanism',
  'how_to', 'verify', 'tradeoffs', 'risk', 'evidence_tier', 'savings', 'sources', 'applies_to'];
const findings = JSON.parse(readFileSync(path.join(site, 'research', 'findings.json'), 'utf8'));
if (!Array.isArray(findings) || findings.length === 0) fail('findings.json: expected a non-empty array');
const ids = new Set();
for (const tip of findings) {
  const where = `findings.json[${tip.id ?? '?'}]`;
  for (const key of REQUIRED) if (!(key in tip)) fail(`${where}: missing "${key}"`);
  if (ids.has(tip.id)) fail(`${where}: duplicate id`);
  ids.add(tip.id);
  if (!/^[a-z0-9]+(-[a-z0-9.]+)+$/.test(tip.id ?? '')) fail(`${where}: id is not kebab-case`);
  if (!['VERIFIED', 'REPORTED', 'UNVERIFIED'].includes(tip.evidence_tier)) fail(`${where}: invalid evidence_tier`);
  if (!Array.isArray(tip.sources) || tip.sources.length === 0) fail(`${where}: needs at least one source`);
  for (const source of tip.sources ?? []) {
    if (!/^https:\/\//.test(source.url ?? '')) fail(`${where}: source url must be https`);
    if (!source.tier || !source.accessed) fail(`${where}: source needs tier and accessed`);
  }
  if (!existsSync(path.join(site, 'tips', `${tip.id}.md`))) fail(`${where}: missing tips/${tip.id}.md`);
}
const cards = tracked.filter((file) => file.startsWith('site/tips/') && file.endsWith('.md'));
for (const card of cards) if (!ids.has(path.basename(card, '.md'))) fail(`${card}: no matching finding`);

// 2. relative Markdown links resolve
for (const file of textFiles.filter((f) => f.endsWith('.md'))) {
  const text = read(file).replace(/```[\s\S]*?```/g, '').replace(/``[^\n]+?``/g, '');
  for (const match of text.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const clean = decodeURIComponent(target.split(/[?#]/)[0]);
    const resolved = path.resolve(path.dirname(path.join(repo, file)), clean);
    if (!resolved.startsWith(repo) || !existsSync(resolved)) fail(`${file}: broken link ${target}`);
    else if (statSync(resolved).isDirectory() && !existsSync(path.join(resolved, 'README.md')) && !existsSync(path.join(resolved, 'index.html'))) {
      // directory links are fine on GitHub; nothing else to check
    }
  }
}

// 3. no em dash in Czech text
const EM = '—';
const CZECH = /[ěščřžůňťď]/i;
const czechFiles = new Set(['site/FIELD_GUIDE_CS.md']);
for (const file of textFiles.filter((f) => /\.(md|html|js)$/.test(f))) {
  const lines = read(file).split('\n');
  let inCzechSection = false;
  lines.forEach((line, index) => {
    if (/<!--\s*lang:cs\s*-->/.test(line)) inCzechSection = true;
    if (/<!--\s*lang:en\s*-->/.test(line)) inCzechSection = false;
    if (!line.includes(EM)) return;
    if (czechFiles.has(file) || inCzechSection || CZECH.test(line) || /^\*\*In Czech\*\*/.test(line)) {
      fail(`${file}:${index + 1}: em dash in Czech text`);
    }
  });
}
for (const tip of findings) {
  for (const [key, value] of Object.entries(tip)) {
    if (key.endsWith('_cs') && JSON.stringify(value).includes(EM)) fail(`findings.json[${tip.id}].${key}: em dash in Czech text`);
  }
}

// 4. personal data and secrets
const ALLOWED_EMAILS = new Set(['97185688+DanielPythoon@users.noreply.github.com']);
const SECRET_PATTERNS = [
  [/\/Users\/[A-Za-z0-9._-]+/, 'macOS home path'],
  [/\/home\/(?!runner\b)[a-z][a-z0-9_-]+\//, 'Linux home path'],
  [/[A-Z]:\\Users\\/, 'Windows home path'],
  [/\/private\/(?:tmp|var)\/[^\s"']*claude-\d+/, 'Claude scratchpad path'],
  [/-Users-[A-Za-z0-9]/, 'encoded home path'],
  [/_CREDENTIALS/, 'credentials folder'],
  [/\bsk-(?:ant-)?[A-Za-z0-9_-]{20,}/, 'API key'],
  [/\bgh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}/, 'GitHub token'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'AWS key'],
  [/\bxox[abpors]-[A-Za-z0-9-]{10,}/, 'Slack token'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
  [/\+42[01][\s\d]{9,}/, 'phone number'],
];
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
for (const file of tracked) {
  if (/(^|\/)\.env(\.|$)/.test(file)) fail(`${file}: .env files must not be committed`);
}
for (const file of textFiles) {
  if (file === 'scripts/check.mjs' || file === 'package-lock.json') continue;
  const lines = read(file).split('\n');
  lines.forEach((line, index) => {
    for (const [pattern, label] of SECRET_PATTERNS) {
      if (pattern.test(line)) fail(`${file}:${index + 1}: possible ${label}`);
    }
    for (const email of line.match(EMAIL) ?? []) {
      if (ALLOWED_EMAILS.has(email)) continue;
      if (/\.(png|jpe?g|webp|svg|js|css)$/i.test(email)) continue; // asset@2x style names
      fail(`${file}:${index + 1}: e-mail address ${email}`);
    }
  });
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`ok: ${findings.length} findings, ${cards.length} cards, ${textFiles.length} text files checked`);
