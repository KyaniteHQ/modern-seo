#!/usr/bin/env node
// Agent walk-through: can a browser agent find and use this page? Drives a real browser with browser-harness.
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { parseTarget } from './lib/http.mjs';
import { parseArgs, Report, runCli } from './lib/report.mjs';

const USAGE = `Usage: node agent-walk.mjs <url> [--step "fill:Label=value"] [--step "press:Name"] [--logged-in] [--json]
Opens the page with browser-harness in an empty session without cookies, reads what an agent sees, tries the keyboard, and lists WebMCP tools.
Steps run in order and use the names an agent would: a field's label or a button's text.
It never submits a form, and stops at names such as Buy, Book or Delete. Use test data only.
--logged-in  use the browser's own session, for pages behind a login. Ask the user first: a link pressed there can act on their account.
Needs browser-harness (https://github.com/browser-use/browser-harness).
Exit codes: 0 no blocker, 1 a step failed, 2 could not run.`;

const DOCS = {
  names: 'https://web.dev/articles/ai-agent-site-ux',
  size: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
  keyboard: 'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html',
  webmcp: 'https://developer.chrome.com/docs/ai/webmcp/imperative-api',
  secure: 'https://developer.chrome.com/docs/ai/webmcp/secure-tools',
};

export function parseStep(text) {
  const fill = text.match(/^fill:(.+?)=([\s\S]+)$/);
  if (fill) return { kind: 'fill', name: fill[1].trim(), value: fill[2] };
  const press = text.match(/^press:(.+)$/);
  if (press) return { kind: 'press', name: press[1].trim() };
  throw new Error(`Not a step: "${text}". Use "fill:Label=value" or "press:Name".`);
}

async function walk(url, steps, loggedIn) {
  const code = await readFile(new URL('./lib/agent-walk.py', import.meta.url), 'utf8');
  return new Promise((ok, fail) => {
    const child = spawn('browser-harness', [], { env: { ...process.env, SEO_AGENT_WALK: JSON.stringify({ url, steps, loggedIn }) }, stdio: ['pipe', 'pipe', 'pipe'] });
    let out = ''; let err = '';
    const timer = setTimeout(() => { child.kill(); fail(new Error('browser-harness did not finish in 2 minutes')); }, 120000);
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.stdin.on('error', () => {});
    child.on('error', (e) => { clearTimeout(timer); fail(new Error(e.code === 'ENOENT' ? 'browser-harness is not installed. Skip this check, or do it by hand with the steps in the seo-live-checks SKILL.md.' : e.message)); });
    child.on('close', () => {
      clearTimeout(timer);
      const line = out.split('\n').find((l) => l.startsWith('SEO_AGENT_WALK_RESULT '));
      if (line) ok(JSON.parse(line.slice('SEO_AGENT_WALK_RESULT '.length)));
      else fail(new Error(`browser-harness gave no result. Is its browser running? Try: browser-harness --doctor\n${(err || out).trim().split('\n').slice(-3).join('\n')}`));
    });
    child.stdin.end(code);
  });
}

const label = (c) => `${c.role} "${c.name || '(no name)'}"  ${c.html ?? ''}`.slice(0, 200);
const FIELD_ROLES = ['Date', 'DateTime', 'InputTime', 'ColorWell', 'textbox', 'searchbox', 'combobox', 'listbox', 'checkbox', 'radio', 'switch', 'slider', 'spinbutton'];

export function readWalk(d, target, steps) {
  if (d.status >= 400) throw new Error(`the browser got HTTP ${d.status} from ${d.finalUrl}, so there is no page to walk through`);
  if (d.finalUrl && !/^https?:/.test(d.finalUrl)) throw new Error('the browser could not open the page');
  const r = new Report('Agent walk-through', target);
  const live = d.controls.filter((c) => !c.disabled && !c.gone && !c.builtIn && c.w > 0 && c.h > 0);
  r.fact('Page', `${d.title} (${d.finalUrl})`);
  r.fact('Controls an agent can see', d.total);
  r.fact('Form fields and buttons', d.controls.filter((c) => c.role !== 'link' && !c.builtIn).map((c) => `${c.role} "${c.name || '(no name)'}"${c.disabled ? ' (disabled)' : ''}`).slice(0, 40));

  if (d.total > d.measured) r.skip(`Size, covering, and Tab reach of ${d.total - d.measured} control(s)`, `only the first ${d.measured} are measured; names were read for all`);
  const readable = d.controls.filter((c, i) => (i < d.measured ? live.includes(c) : !c.disabled));
  const unnamed = readable.filter((c) => !c.name);
  if (unnamed.length) r.add('fix', 'no-name', `${unnamed.length} control(s) have no name, so an agent or screen reader cannot tell what they do.`, { evidence: unnamed.slice(0, 5).map(label), source: DOCS.names });
  const names = new Map();
  for (const c of readable) if (c.name && c.role === 'button') names.set(c.name, (names.get(c.name) ?? 0) + 1);
  const repeated = [...names].filter(([, n]) => n >= 3);
  if (repeated.length) r.add('check', 'same-name', 'Several buttons share one name, so an agent cannot tell them apart by name.', { evidence: repeated.slice(0, 5).map(([n, k]) => `"${n}": ${k} buttons`), source: DOCS.names });
  const covered = live.filter((c) => c.covered);
  if (covered.length) r.add('check', 'covered', `${covered.length} control(s) sit under another element, so a click would hit something else.`, { evidence: covered.slice(0, 5).map((c) => `${c.role} "${c.name}" is under ${c.covered}`), source: DOCS.names });
  const small = live.filter((c) => (c.w < 24 || c.h < 24) && !(c.role === 'link' && c.inline) && !['checkbox', 'radio'].includes(c.role));
  if (small.length) r.add('check', 'small-target', `${small.length} control(s) are smaller than 24 by 24 pixels. The accessibility rule has exceptions, such as enough space around them.`, { evidence: small.slice(0, 5).map((c) => `${c.role} "${c.name}" is ${c.w} by ${c.h}`), source: DOCS.size });
  r.ran('Names, size, and covering of controls, from the accessibility tree');

  // Arrow keys move inside radio groups, tab lists, and menus, so Tab alone is not expected to reach each one.
  const missed = live.filter((c) => !c.tab && [...FIELD_ROLES, 'button', 'link'].includes(c.role) && !['radio', 'listbox'].includes(c.role));
  if (d.stuck) r.add('fix', 'keyboard-trap', `The Tab key gets stuck on "${d.stuck}".`, { source: DOCS.keyboard });
  else if (d.tabLimit) r.skip('Full keyboard order', `stopped after ${d.tabs} Tab presses`);
  else if (missed.length) r.add('check', 'not-in-tab-order', `${missed.length} control(s) were not reached with the Tab key.`, { evidence: missed.slice(0, 5).map(label), source: DOCS.keyboard });
  if (d.frames) r.skip('Controls inside an embedded frame', 'the Tab key went into it, and this tool does not look inside');
  r.ran(`Keyboard: ${d.tabs} Tab stops`);

  const w = d.webmcp;
  if (w?.newer) r.skip('WebMCP tools registered the newer way', 'the browser has window.toolManager, which this tool cannot list. Lighthouse 13.9 and later detects those tools');
  if (!w?.supported && !w?.newer) r.skip('WebMCP JavaScript tools', 'this browser or page does not have WebMCP switched on');
  else if (w?.failed) r.skip('WebMCP JavaScript tools', 'the page did not list its tools in time');
  else if (w?.supported) {
    r.fact('WebMCP tools (listed, not run)', w.tools.map((t) => `${t.name}: ${t.description.replace(/\s+/g, ' ').slice(0, 120)}`));
    const risky = w.tools.filter((t) => /buy|pay|purchase|order|checkout|book|reserve|delete|remove|cancel|transfer/i.test(t.name) && !t.annotations?.consequentialHint && !t.annotations?.readOnlyHint);
    if (risky.length) r.add('check', 'webmcp-consequential', 'These tools sound like they commit to something but do not set consequentialHint. The server should still enforce confirmation.', { evidence: risky.map((t) => t.name), source: DOCS.secure });
    const long = w.tools.filter((t) => t.description.length > 500);
    if (long.length) r.add('info', 'webmcp-long', 'Some tool descriptions are over Chrome\'s suggested 500 characters.', { evidence: long.map((t) => `${t.name}: ${t.description.length}`), source: DOCS.secure });
    r.ran('WebMCP tool list');
  }
  if (w?.forms?.length) r.fact('Forms with WebMCP markup', w.forms.map((f) => `${f.name}${f.autosubmit ? ' (submits without the user)' : ''}`));

  if (steps.length) {
    r.fact('Steps', d.steps.map((s) => `${s.ok ? (s.stopped ? 'STOPPED' : 'done') : 'FAILED'}  ${s.kind} "${s.name}": ${s.result ?? s.why}`));
    for (const s of d.steps.filter((x) => !x.ok)) r.add('blocker', 'step-failed', `The walk could not ${s.kind} "${s.name}". Check the name you gave first; if it is what the page shows, an agent has the same problem.`, { evidence: s.why });
    const left = steps.length - d.steps.length;
    if (left) r.skip(`${left} later step(s)`, 'the walk ended before them');
    if (d.stopped?.length) r.fact('Stopped by the safety guard', d.stopped);
    r.ran(`${d.steps.length} step(s), finding controls by name`);
  } else r.skip('Filling in a form', 'no --step was given');
  r.skip('Submitting, buying, or booking', 'this tool never does that; test it with the owner in a test environment');
  r.skip('What a specific assistant would do', 'ChatGPT, Gemini, and Claude each behave differently');
  return r;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await runCli(USAGE, async (argv) => {
    const { opts, rest } = parseArgs(argv, { json: 'flag', step: 'list', 'logged-in': 'flag' });
    if (rest.length !== 1) throw new Error('Give exactly one URL.');
    const target = parseTarget(rest[0], { keepHash: true });
    const steps = (opts.step ?? []).map(parseStep);
    const report = readWalk(await walk(target, steps, Boolean(opts['logged-in'])), target, steps);
    report.print(opts.json);
    return report.exitCode;
  });
}
