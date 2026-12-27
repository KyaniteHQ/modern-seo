import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseStep } from '../../skills/seo-live-checks/scripts/agent-walk.mjs';
import { startFixture } from './fixture-site.mjs';

// These tests drive your real browser through browser-harness, so they run only when asked for.
const skip = process.env.TEST_BROWSER_HARNESS ? false : 'set TEST_BROWSER_HARNESS=1 to run it in your browser';
const cli = fileURLToPath(new URL('../../skills/seo-live-checks/scripts/agent-walk.mjs', import.meta.url));
const run = (args, env = {}) => new Promise((ok) => {
  const c = spawn(process.execPath, [cli, ...args], { env: { ...process.env, ...env } });
  let out = ''; let err = '';
  c.stdout.on('data', (d) => { out += d; }); c.stderr.on('data', (d) => { err += d; });
  c.on('close', (code) => ok({ code, err, data: out.startsWith('{') ? JSON.parse(out) : null }));
});
const ids = (r) => { assert.ok(r.data, r.err); return r.data.findings.map((f) => f.id).sort(); };
let site;
before(async () => { site = await startFixture(); });
after(() => site.close());

test('steps are parsed, and anything else is refused', () => {
  assert.deepEqual(parseStep('fill:Full name=Ada = L'), { kind: 'fill', name: 'Full name', value: 'Ada = L' });
  assert.deepEqual(parseStep('press:Next'), { kind: 'press', name: 'Next' });
  for (const bad of ['click:x', 'fill:x', 'press:']) assert.throws(() => parseStep(bad));
});
test('without browser-harness it says so and exits 2', async () => {
  const r = await run([`${site.base}/clean`], { PATH: '/nonexistent' });
  assert.equal(r.code, 2);
  assert.match(r.err, /not installed/);
});
test('a good form passes, and the walk stops before submitting', { skip }, async () => {
  const r = await run([`${site.base}/agent-good`, '--json', '--step', 'fill:City=Berlin', '--step', 'fill:Arrival=2027-03-01', '--step', 'press:Show filters', '--step', 'press:Continue']);
  assert.equal(r.code, 0, r.err);
  assert.deepEqual(ids(r), []);
  assert.match(r.data.facts.Steps[1], /2027-03-01/);
  assert.match(r.data.facts.Steps[3], /^STOPPED/);
});
test('planted faults are found', { skip }, async () => {
  assert.deepEqual(ids(await run([`${site.base}/agent-bad`, '--json'])), ['covered', 'no-name', 'not-in-tab-order', 'small-target']);
  assert.deepEqual(ids(await run([`${site.base}/agent-trap`, '--json'])), ['keyboard-trap']);
});
test('a header that hides while scrolling is not called covered', { skip }, async () => {
  assert.deepEqual(ids(await run([`${site.base}/agent-header`, '--json'])), []);
});
test('a page behind a # route is really the page tested', { skip }, async () => {
  assert.deepEqual(ids(await run([`${site.base}/agent-list`, '--json'])), []);
  assert.deepEqual(ids(await run([`${site.base}/agent-list#/results`, '--json'])), ['no-name', 'same-name']);
});
test('a wrong name fails the step and lists what exists', { skip }, async () => {
  const r = await run([`${site.base}/agent-good`, '--json', '--step', 'fill:Town=Berlin']);
  assert.equal(r.code, 1);
  assert.match(r.data.findings[0].evidence, /City/);
});
test('hidden writes behind a harmless button never reach the server', { skip }, async () => {
  const r = await run([`${site.base}/agent-sneaky`, '--json', '--step', 'press:Show more']);
  assert.equal(r.data.facts['Stopped by the safety guard'].length, 4);
  assert.ok(site.hits.every((h) => h.method === 'GET'));
});
test('a page that kept its own copy of fetch or submit cannot write either', { skip }, async () => {
  const before = site.hits.length;
  const r = await run([`${site.base}/agent-early`, '--json', '--step', 'press:Show more']);
  assert.equal(r.data.facts['Stopped by the safety guard'].length, 2);
  assert.ok(site.hits.slice(before).every((h) => h.method === 'GET'));
});
test('many fields inside a frame are not a keyboard trap', { skip }, async () => {
  const r = await run([`${site.base}/agent-frame`, '--json']);
  assert.ok(!ids(r).includes('keyboard-trap'));
  assert.ok(r.data.skipped.some((s) => s.what.includes('embedded frame')));
});
test('names that commit to something are never pressed, also in other languages', { skip }, async () => {
  for (const name of ['Unsubscribe', 'Close account', 'Konto löschen', 'Résilier', 'Add to cart', 'Siparişi tamamla']) {
    const r = await run([`${site.base}/agent-commit`, '--json', '--step', `press:${name}`]);
    assert.match(r.data.facts.Steps[0], /^STOPPED/, name);
  }
  assert.ok(!site.hits.some((h) => h.path === '/pressed'));
});
