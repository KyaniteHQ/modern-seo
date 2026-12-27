import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { checkRender, missingWords } from '../../skills/seo-live-checks/scripts/check-render.mjs';
import { findBrowser, launch } from '../../skills/seo-live-checks/scripts/lib/browser.mjs';
import { startFixture } from './fixture-site.mjs';

const skip = findBrowser() ? false : 'no Chromium-based browser on this machine';
let site; let browser;
before(async () => { site = await startFixture(); if (!skip) browser = await launch(); });
after(async () => { await browser?.close(); await site.close(); });

const EXPECTED = {
  '/clean': [],
  '/js-content': ['js-content'],
  '/js-noindex': ['js-adds-noindex'],
  '/js-unhides': ['js-removes-noindex'],
  '/noindex': ['noindex'],
  '/js-canonical': ['js-changes-canonical'],
  '/js-errors': ['failed-requests', 'js-errors'],
  '/fake-links': ['links-without-href'],
  '/script-blocked': ['blocked-resources'],
  '/mobile-less': ['mobile-missing-text', 'mobile-title'],
  '/wide': ['mobile-overflow'],
};
test('each page reports exactly its planted faults', { skip, concurrency: 4 }, async (t) => {
  await Promise.all(Object.entries(EXPECTED).map(([path, ids]) => t.test(path, async () => {
    assert.deepEqual((await checkRender(site.base + path, browser)).data.findings.map((f) => f.id).sort(), ids);
  })));
});
test('a refused page is "could not run", never a pass', { skip }, () => assert.rejects(checkRender(`${site.base}/challenge`, browser), /bot check/));
test('only GET requests were sent', () => assert.ok(site.hits.every((h) => h.method === 'GET')));
test('missingWords counts repeats', () => assert.deepEqual(missingWords('a b b c', 'b a').missing, ['b', 'c']));
test('the throwaway profile is deleted', { skip }, async () => {
  const count = () => readdirSync(tmpdir()).filter((n) => n.startsWith('seo-check-')).length;
  const start = count();
  const extra = await launch();
  assert.equal(count(), start + 1);
  await extra.close();
  assert.equal(count(), start);
});
