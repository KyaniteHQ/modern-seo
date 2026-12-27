import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { findBrowser } from '../../skills/seo-live-checks/scripts/lib/browser.mjs';
import { locate, readResult } from '../../skills/seo-live-checks/scripts/run-lighthouse.mjs';
import { startFixture } from './fixture-site.mjs';

const cli = fileURLToPath(new URL('../../skills/seo-live-checks/scripts/run-lighthouse.mjs', import.meta.url));
const run = (args, env = {}) => new Promise((ok) => {
  const c = spawn(process.execPath, [cli, ...args], { env: { ...process.env, ...env } });
  let out = ''; let err = '';
  c.stdout.on('data', (d) => { out += d; }); c.stderr.on('data', (d) => { err += d; });
  c.on('close', (code) => ok({ code, out, err }));
});
const installed = await locate().then(() => true, () => false);
const skip = !findBrowser() ? 'no Chromium-based browser' : !installed ? 'Lighthouse is not downloaded' : false;
let site;
before(async () => { site = await startFixture(); });
after(() => site.close());

test('planted faults on a real Lighthouse run', { skip }, async () => {
  const [bad, good] = await Promise.all([run([`${site.base}/lighthouse-bad`, '--json', '--webmcp']), run([`${site.base}/clean`, '--json'])]);
  assert.equal(bad.code, 1, bad.err);
  const found = Object.fromEntries(JSON.parse(bad.out).findings.map((f) => [f.id, f.level]));
  assert.equal(found['is-crawlable'], 'blocker');
  assert.equal(found['document-title'], 'fix');
  assert.equal(found['webmcp-schema-validity'], 'fix');
  assert.equal(found['agent-accessibility-tree'], 'fix');
  assert.equal(good.code, 0, good.err);
  assert.deepEqual(JSON.parse(good.out).findings.filter((f) => ['blocker', 'fix'].includes(f.level)), []);
});

test('it never downloads without permission', { skip: findBrowser() ? false : 'no browser' }, async () => {
  const cache = mkdtempSync(join(tmpdir(), 'empty-npm-'));
  try {
    const r = await run(['https://example.com'], { npm_config_cache: cache, PATH: process.env.PATH.split(':').filter((p) => !p.includes('lighthouse')).join(':') });
    assert.equal(r.code, 2);
    assert.match(r.err, /Ask the user/);
  } finally { rmSync(cache, { recursive: true, force: true }); }
});

const lhr = (audits, extra = {}) => ({
  lighthouseVersion: '13.0.0', configSettings: { formFactor: 'mobile' }, audits,
  categories: { 'agentic-browsing': { title: 'Agentic Browsing', auditRefs: Object.keys(audits).map((id) => ({ id })) } }, ...extra,
});
test('a missing llms.txt is not a finding, a broken one is INFO', () => {
  const at = (a) => readResult(lhr({ 'llms-txt': { title: 'llms.txt', ...a } }), 'https://e.com').data.findings.map((f) => f.level);
  assert.deepEqual(at({ scoreDisplayMode: 'notApplicable', score: null }), []);
  assert.deepEqual(at({ scoreDisplayMode: 'binary', score: 0 }), ['info']);
});
test('an audit this tool does not know is shown as CHECK', () => {
  assert.deepEqual(readResult(lhr({ 'brand-new': { title: 'New audit', scoreDisplayMode: 'binary', score: 0 } }), 'https://e.com').data.findings.map((f) => [f.id, f.level]), [['brand-new', 'check']]);
});
test('a failed run is an error, never a pass', () => {
  assert.throws(() => readResult(lhr({}, { runtimeError: { code: 'NO_FCP', message: 'no paint' } }), 'https://e.com'), /could not test/);
});
