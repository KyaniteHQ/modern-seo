#!/usr/bin/env node
// Lighthouse, sorted into what matters for Search, for people and agents, and what to ignore.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { findBrowser } from './lib/browser.mjs';
import { parseTarget } from './lib/http.mjs';
import { parseArgs, Report, runCli } from './lib/report.mjs';

const USAGE = `Usage: node run-lighthouse.mjs <url> [--allow-download] [--webmcp] [--desktop] [--save <file.json>] [--json]
Runs Lighthouse 13 in its own browser profile. Needs Node 22.19+, npm, and Chrome, Chromium, Brave, or Edge.
--allow-download  let npm download Lighthouse if it is not on this machine yet. Ask the user first.
--webmcp          switch on Chrome's experimental WebMCP support, for pages outside its trial.
Exit codes: 0 no blocker, 1 blocker found, 2 could not run.`;

const PACKAGE = 'lighthouse@13';
const CATEGORIES = ['seo', 'accessibility', 'agentic-browsing', 'performance'];
const DOC = 'https://developer.chrome.com/docs/lighthouse';
const CWV = 'https://developers.google.com/search/docs/appearance/core-web-vitals';

/** How to read a failed audit. Anything not listed becomes CHECK, so new audits are never hidden. */
export const TRIAGE = {
  'is-crawlable': ['blocker', 'The page is blocked from indexing. Fine only if that is intended.'],
  'http-status-code': ['blocker', 'The page returns an error status.'],
  'robots-txt': ['fix', 'robots.txt has errors.'],
  'document-title': ['fix', 'The page has no title.'],
  canonical: ['fix', 'The canonical is not valid.'],
  hreflang: ['fix', 'hreflang is not valid.'],
  'crawlable-anchors': ['fix', 'Some links cannot be followed by crawlers.'],
  'link-text': ['check', 'Some link text does not describe its target.'],
  'image-alt': ['fix', 'Some images have no alt text.'],
  'meta-description': ['check', 'No meta description. Google can write its own snippet.'],
  'agent-accessibility-tree': ['fix', 'Agents get a faulty accessibility tree for this page.'],
  'webmcp-schema-validity': ['fix', 'WebMCP markup has errors.'],
  'webmcp-form-coverage': ['info', 'Some forms have no WebMCP markup. That is optional and still experimental.'],
  'webmcp-registered-tools': ['info', 'Lighthouse has a remark about the WebMCP tools on this page.'],
  'cumulative-layout-shift': ['check', 'The layout moves while loading.'],
  'llms-txt': ['info', 'The site has an llms.txt with errors. Google Search ignores this file, so this is not an SEO fault. Fix or remove it.'],
  'ard-schema': ['check', 'The site publishes an ARD manifest with errors.'],
};
const LAB_LIMITS = { 'largest-contentful-paint': [2500, 'Largest Contentful Paint'], 'cumulative-layout-shift': [0.1, 'Cumulative Layout Shift'] };

function run(command, args, { timeoutMs, env } = {}) {
  return new Promise((ok) => {
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, ...env } });
    let out = ''; let err = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    const timer = setTimeout(() => { err += '\ntimed out'; child.kill(); }, timeoutMs);
    child.on('error', (e) => { clearTimeout(timer); ok({ code: -1, out, err: e.message }); });
    child.on('close', (code) => { clearTimeout(timer); ok({ code, out, err }); });
  });
}

/** On Windows npm is a .cmd file, which needs a shell. Calling its script with node keeps the URL out of a shell. */
function npm() {
  if (process.platform !== 'win32') return ['npm', []];
  const script = join(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
  if (!existsSync(script)) throw new Error('npm was not found next to Node.');
  return [process.execPath, [script]];
}

/** Finds Lighthouse without downloading, unless allowed. Returns the command to run it. */
export async function locate({ allowDownload = false } = {}) {
  if (process.platform !== 'win32') {
    const local = await run('lighthouse', ['--version'], { timeoutMs: 20000 });
    if (local.code === 0 && /^13\./.test(local.out.trim())) return { command: 'lighthouse', args: [], version: local.out.trim() };
  }
  const [command, prefix] = npm();
  const exec = (...flags) => [...prefix, 'exec', ...flags, '--yes', PACKAGE, '--'];
  const cached = await run(command, [...exec('--offline'), '--version'], { timeoutMs: 30000 });
  if (cached.code === 0) return { command, args: exec('--offline'), version: cached.out.trim() };
  if (!allowDownload) throw new Error('Lighthouse is not on this machine. Ask the user, then run again with --allow-download to get it from npm.');
  const got = await run(command, [...exec(), '--version'], { timeoutMs: 120000 });
  if (got.code !== 0) throw new Error(`npm could not download Lighthouse:\n${got.err.trim().split('\n').slice(0, 4).join('\n')}`);
  return { command, args: exec('--offline'), version: got.out.trim() };
}

const score = (s) => (s === null || s === undefined ? 'n/a' : String(Math.round(s * 100)));

export function readResult(lhr, target, { webmcp = false } = {}) {
  const r = new Report('Lighthouse', target);
  if (lhr.runtimeError?.code) throw new Error(`Lighthouse could not test the page: ${lhr.runtimeError.message}`);
  r.fact('Lighthouse', `${lhr.lighthouseVersion}, ${lhr.configSettings.formFactor}, one lab run`);
  if (lhr.finalDisplayedUrl && lhr.finalDisplayedUrl !== target) r.fact('Page tested', lhr.finalDisplayedUrl);
  const [lhMajor, lhMinor] = lhr.lighthouseVersion.split('.').map(Number);
  if (lhMajor === 13 && lhMinor < 9) r.skip('Tools registered the new way (window.toolManager)', `Lighthouse ${lhr.lighthouseVersion} predates that; 13.9 and later detect them`);
  for (const w of lhr.runWarnings ?? []) r.add('info', 'run-warning', `Lighthouse warning: ${w}`);
  const seen = new Set();
  for (const id of CATEGORIES) {
    const cat = lhr.categories[id];
    if (!cat) { r.skip(id, 'this Lighthouse version has no such category'); continue; }
    if (id === 'agentic-browsing') {
      const counted = cat.auditRefs.map((a) => lhr.audits[a.id]).filter((a) => !['notApplicable', 'informative', 'manual', 'error'].includes(a.scoreDisplayMode));
      r.fact('Agentic browsing', `${counted.filter((a) => a.score >= 0.9).length} of ${counted.length} checks that apply passed (a count, not a 0-100 score)`);
      const na = cat.auditRefs.filter((a) => lhr.audits[a.id].scoreDisplayMode === 'notApplicable').map((a) => a.id);
      if (na.length) r.fact('Agentic checks that do not apply', `${na.join(', ')} (not failures)`);
      if (na.includes('webmcp-schema-validity') && !webmcp) r.skip('WebMCP', 'the page has no WebMCP tools, or is not in Chrome\'s trial. Run again with --webmcp to tell which');
    } else r.fact(`${cat.title} score`, `${score(cat.score)} of 100`);
    if (id === 'performance') {
      const failed = cat.auditRefs.map((ref) => lhr.audits[ref.id]).filter((a) => a?.scoreDisplayMode === 'error');
      if (failed.length) r.skip(`${failed.length} performance audit(s)`, `Lighthouse could not run them, such as ${failed[0].title}: ${failed[0].errorMessage}`);
      if (typeof cat.score === 'number') r.ran('Performance audits');
      continue;
    }
    r.ran(`${cat.title} audits`);
    for (const ref of cat.auditRefs) {
      const a = lhr.audits[ref.id];
      if (seen.has(ref.id) || ref.id === 'cumulative-layout-shift') continue;
      seen.add(ref.id);
      if (a.scoreDisplayMode === 'error') { r.skip(a.title, `Lighthouse could not run it: ${a.errorMessage}`); continue; }
      const remark = a.scoreDisplayMode === 'informative' && (a.warnings?.length || (ref.id === 'webmcp-form-coverage' && a.details?.items?.length));
      if (!remark && (['notApplicable', 'manual', 'informative'].includes(a.scoreDisplayMode) || a.score === null || a.score >= 0.9)) continue;
      const [level, message] = TRIAGE[ref.id] ?? [id === 'accessibility' ? 'fix' : 'check', `${a.title.replace(/\.$/, '')}.${id === 'accessibility' ? ' (Accessibility: this affects people who use the page.)' : ''}`];
      const evidence = [...(a.displayValue ? [a.displayValue] : []), ...(a.warnings ?? []).map(String), ...(a.explanation ? [a.explanation] : []), ...(a.details?.items ?? []).map((i) => i.node?.snippet ?? i.source?.snippet ?? i.href ?? i.url ?? i.text).filter((x) => typeof x === 'string').slice(0, 3)];
      r.add(level, ref.id, message, { ...(evidence.length && { evidence }), source: /\((https:[^)]+)\)/.exec(a.description ?? '')?.[1] ?? DOC });
    }
  }
  const metrics = [];
  for (const [id, [limit, name]] of Object.entries(LAB_LIMITS)) {
    const a = lhr.audits[id];
    if (typeof a?.numericValue !== 'number') continue;
    metrics.push(`${name}: ${a.displayValue} (goal ${id === 'cumulative-layout-shift' ? '0.1' : '2.5 s'})`);
    if (a.numericValue > limit) r.add('check', id, `${name} is over Google's goal in this lab run. Confirm with real-visitor data before acting.`, { evidence: a.displayValue, source: CWV });
  }
  if (metrics.length) r.fact('Lab metrics', metrics);
  r.skip('Interaction to Next Paint', 'it needs real visitors; see Core Web Vitals in Search Console');
  r.skip('Run-to-run change', 'this is one run; performance numbers vary between runs');
  return r;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await runCli(USAGE, async (argv) => {
    const { opts, rest } = parseArgs(argv, { json: 'flag', desktop: 'flag', webmcp: 'flag', 'allow-download': 'flag', save: 'value' });
    if (rest.length !== 1) throw new Error('Give exactly one URL.');
    const target = parseTarget(rest[0], { keepHash: true });
    const browser = findBrowser();
    if (!browser) throw new Error('No Chrome, Chromium, Brave, or Edge found. Install one or set CHROME_PATH.');
    const tool = await locate({ allowDownload: opts['allow-download'] });
    const dir = await mkdtemp(join(tmpdir(), 'seo-lighthouse-'));
    try {
      const file = join(dir, 'report.json');
      const res = await run(tool.command, [...tool.args, target, '--output=json', `--output-path=${file}`, `--only-categories=${CATEGORIES.join(',')}`, `--chrome-flags=--headless=new${opts.webmcp ? ' --enable-features=WebMCP' : ''}`, '--no-enable-error-reporting', '--quiet', ...(opts.desktop ? ['--preset=desktop'] : [])], { timeoutMs: 120000, env: { CHROME_PATH: browser } });
      const text = await readFile(file, 'utf8').catch(() => null);
      if (!text) throw new Error(`Lighthouse gave no result:\n${res.err.trim().split('\n').slice(-4).join('\n')}`);
      if (opts.save) await copyFile(file, opts.save);
      const report = readResult(JSON.parse(text), target, { webmcp: opts.webmcp });
      report.print(opts.json);
      return report.exitCode;
    } finally { await rm(dir, { recursive: true, force: true }); }
  });
}
