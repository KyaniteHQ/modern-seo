#!/usr/bin/env node
// Says which checks can run on this machine. Changes and downloads nothing.
import { spawnSync } from 'node:child_process';
import { findBrowser } from './lib/browser.mjs';
import { runCli } from './lib/report.mjs';
import { locate } from './run-lighthouse.mjs';

await runCli('Usage: node doctor.mjs\nLists which checks can run here.', async () => {
  const [major, minor] = process.versions.node.split('.').map(Number);
  const browser = findBrowser();
  const lighthouse = browser ? await locate().catch(() => null) : null;
  const harness = spawnSync('browser-harness', ['--version'], { encoding: 'utf8', timeout: 20000 });
  const row = (ok, name, note) => console.log(`${ok ? 'yes' : 'NO '}  ${name.padEnd(20)} ${note}`);
  row(true, 'check-page.mjs', `Node ${process.versions.node}`);
  row(true, 'crawl.mjs', `Node ${process.versions.node}`);
  const node22 = major >= 22;
  row(browser && node22, 'check-render.mjs', !node22 ? 'needs Node 22 or newer' : browser ?? 'needs Chrome, Chromium, Brave, or Edge (or set CHROME_PATH)');
  const nodeLh = major > 22 || (major === 22 && minor >= 19);
  row(browser && nodeLh && lighthouse, 'run-lighthouse.mjs', !nodeLh ? 'needs Node 22.19 or newer' : !browser ? 'needs a browser, as above' : lighthouse ? `Lighthouse ${lighthouse.version}` : 'Lighthouse is not downloaded; ask the user, then use --allow-download');
  row(harness.status === 0, 'agent-walk.mjs', harness.status === 0 ? `browser-harness ${harness.stdout.trim()}; its browser must be running` : 'needs browser-harness');
  return 0;
});
