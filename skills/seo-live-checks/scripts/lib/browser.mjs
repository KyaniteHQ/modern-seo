// Finds a Chromium-based browser, starts it with a throwaway profile, and talks to it over CDP.
import { spawn } from 'node:child_process';
import { accessSync, constants } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';

const MAC = ['Google Chrome', 'Google Chrome Canary', 'Chromium', 'Brave Browser', 'Microsoft Edge'];
const PATH_NAMES = ['google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser', 'brave-browser', 'microsoft-edge'];
const WINDOWS = ['Google\\Chrome\\Application\\chrome.exe', 'Microsoft\\Edge\\Application\\msedge.exe', 'BraveSoftware\\Brave-Browser\\Application\\brave.exe'];

/** Waits for a promise, but no longer than `ms`. Clears its timer so the program can exit. */
function within(promise, ms) {
  let timer;
  return Promise.race([promise, new Promise((ok) => { timer = setTimeout(ok, ms); })]).finally(() => clearTimeout(timer));
}

const runnable = (p) => { try { accessSync(p, constants.X_OK); return true; } catch { return false; } };

export function findBrowser() {
  if (process.env.CHROME_PATH) return runnable(process.env.CHROME_PATH) ? process.env.CHROME_PATH : null;
  const paths = process.platform === 'darwin'
    ? ['/Applications', join(homedir(), 'Applications')].flatMap((dir) => MAC.map((n) => `${dir}/${n}.app/Contents/MacOS/${n}`))
    : process.platform === 'win32'
      ? [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean).flatMap((d) => WINDOWS.map((w) => join(d, w)))
      : (process.env.PATH ?? '').split(delimiter).flatMap((d) => PATH_NAMES.map((n) => join(d, n)));
  return paths.find(runnable) ?? null;
}

class Connection {
  constructor(ws) {
    this.ws = ws; this.id = 0; this.waiting = new Map(); this.listeners = [];
    ws.addEventListener('message', ({ data }) => {
      const m = JSON.parse(data);
      if (m.id) { const w = this.waiting.get(m.id); this.waiting.delete(m.id); if (w) m.error ? w.fail(new Error(`${w.method}: ${m.error.message}`)) : w.ok(m.result); } else this.listeners.forEach((l) => l(m));
    });
    ws.addEventListener('close', () => { this.waiting.forEach((w) => w.fail(new Error('the browser closed'))); this.waiting.clear(); });
  }
  static open(url) {
    return new Promise((ok, fail) => {
      const ws = new WebSocket(url);
      ws.addEventListener('open', () => ok(new Connection(ws)));
      ws.addEventListener('error', () => fail(new Error('could not connect to the browser')));
    });
  }
  send(method, params = {}, sessionId, timeoutMs = 30000) {
    const id = ++this.id;
    return new Promise((ok, fail) => {
      const timer = setTimeout(() => { this.waiting.delete(id); fail(new Error(`${method} timed out`)); }, timeoutMs);
      this.waiting.set(id, { method, ok: (v) => { clearTimeout(timer); ok(v); }, fail: (e) => { clearTimeout(timer); fail(e); } });
      this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
}

/** Starts a separate headless browser, so the user's own browser, logins, and tabs are never touched. */
export async function launch() {
  if (typeof WebSocket === 'undefined') throw new Error(`Node 22 or newer is needed for browser checks (this is ${process.versions.node}).`);
  const path = findBrowser();
  if (!path) throw new Error('No Chrome, Chromium, Brave, or Edge found. Install one or set CHROME_PATH.');
  const profile = await mkdtemp(join(tmpdir(), 'seo-check-'));
  const child = spawn(path, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-networking', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  const close = async () => {
    if (child.exitCode === null && child.signalCode === null) { const gone = new Promise((ok) => child.once('exit', ok)); child.kill(); await within(gone, 5000); if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL'); }
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  };
  try {
    let failed = null;
    child.once('error', (e) => { failed = e; });
    let port;
    for (let i = 0; i < 150 && !port; i++) {
      if (failed || child.exitCode !== null) throw new Error(`the browser did not start (${failed?.message ?? `exit ${child.exitCode}`})`);
      await new Promise((ok) => setTimeout(ok, 100));
      port = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').then((s) => s.split('\n'), () => null);
      if (port && port.length < 2) port = null;
    }
    if (!port) throw new Error('the browser did not open its debugging port in 15 seconds');
    const conn = await Connection.open(`ws://127.0.0.1:${port[0]}${port[1]}`);
    const { product, userAgent } = await conn.send('Browser.getVersion');
    return { conn, product, userAgent, path, close: async () => { conn.ws.close(); await close(); } };
  } catch (e) { await close(); throw e; }
}

export const DEVICES = {
  mobile: { width: 412, height: 823, deviceScaleFactor: 1.75, mobile: true },
  desktop: { width: 1350, height: 940, deviceScaleFactor: 1, mobile: false },
};

/** Opens a URL in a fresh, cookie-free context and returns what `collect` (page JavaScript) reports. */
export async function visit(browser, url, device, collect, { settleMs = 1000, timeoutMs = 25000 } = {}) {
  const { conn } = browser;
  const { browserContextId } = await conn.send('Target.createBrowserContext', { disposeOnDetach: true });
  const { targetId } = await conn.send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await conn.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (m, p) => conn.send(m, p, sessionId);
  await conn.send('Browser.setDownloadBehavior', { behavior: 'deny', browserContextId }).catch(() => {});
  const log = { errors: [], failed: [], requests: [], document: null, timedOut: false, opened: [] };
  const requests = new Map();
  let loaded; const onLoad = new Promise((ok) => { loaded = ok; });
  let lastActivity = Date.now(); let open = 0;
  const listener = ({ method, params, sessionId: s }) => {
    if (s !== sessionId) return;
    if (method === 'Page.loadEventFired') loaded();
    if (method === 'Page.javascriptDialogOpening') send('Page.handleJavaScriptDialog', { accept: false }).catch(() => {});
    if (method === 'Network.requestWillBeSent') { if (!requests.has(params.requestId)) { open++; if (params.type === 'Document' && params.frameId === targetId) log.opened.push(params.request.url); } requests.set(params.requestId, { url: params.request.url, type: params.type, method: params.request.method }); lastActivity = Date.now(); }
    if (method === 'Network.responseReceived') { const r = requests.get(params.requestId); if (r) { r.status = params.response.status; if (params.type === 'Document' && !log.document) log.document = { url: params.response.url, status: params.response.status }; } }
    if (method === 'Network.loadingFinished' || method === 'Network.loadingFailed') {
      open = Math.max(0, open - 1); lastActivity = Date.now();
      const r = requests.get(params.requestId);
      if (method === 'Network.loadingFailed' && r && !params.canceled) log.failed.push(`${r.type} ${r.url} (${params.errorText || params.blockedReason || 'no reason given'})`);
    }
    if (method === 'Runtime.exceptionThrown') log.errors.push((params.exceptionDetails.exception?.description ?? params.exceptionDetails.text).split('\n')[0].slice(0, 200));
    if (method === 'Runtime.consoleAPICalled' && params.type === 'error') log.errors.push(params.args.map((a) => a.value ?? a.description ?? a.type).join(' ').slice(0, 200));
  };
  conn.listeners.push(listener);
  try {
    await Promise.all([send('Page.enable'), send('Runtime.enable'), send('Network.enable')]);
    await send('Emulation.setDeviceMetricsOverride', device);
    if (!device.mobile) await send('Emulation.setUserAgentOverride', { userAgent: browser.userAgent.replace('HeadlessChrome', 'Chrome') });
    if (device.mobile) {
      const ua = `Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) ${browser.product.replace('HeadlessChrome', 'Chrome').split('/')[0]}/${browser.product.split('/')[1]?.split('.')[0]}.0.0.0 Mobile Safari/537.36`;
      await send('Emulation.setUserAgentOverride', { userAgent: ua, platform: 'Android' });
      await send('Emulation.setTouchEmulationEnabled', { enabled: true });
    }
    const nav = await send('Page.navigate', { url });
    if (nav.errorText) throw new Error(`the browser could not open the page (${nav.errorText})`);
    const deadline = Date.now() + timeoutMs;
    await within(onLoad, timeoutMs);
    // Wait until both the network and the page's own content have been still for a moment, counted
    // from after load, so client-side rendering can finish even on a slow or busy machine.
    lastActivity = Date.now();
    let size = null;
    while (Date.now() < deadline && !(open === 0 && Date.now() - lastActivity > settleMs)) {
      await new Promise((ok) => setTimeout(ok, 150));
      const now = (await send('Runtime.evaluate', { expression: 'document.readyState + document.getElementsByTagName("*").length + ":" + (document.body?.textContent.length ?? 0)', returnByValue: true })).result.value;
      if (now !== size) { size = now; lastActivity = Date.now(); }
    }
    log.timedOut = Date.now() >= deadline;
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: `(${collect})()`, returnByValue: true, awaitPromise: true });
    if (exceptionDetails) throw new Error(`could not read the page (${exceptionDetails.exception?.description ?? exceptionDetails.text})`);
    log.requests = [...requests.values()];
    // The browser asks for /favicon.ico by itself; its absence is not a fault of the page.
    for (const r of log.requests) if (r.status >= 400 && !(r.type === 'Other' && new URL(r.url).pathname === '/favicon.ico')) log.failed.push(`${r.type} ${r.url} (HTTP ${r.status})`);
    return { ...log, errors: [...new Set(log.errors)], failed: [...new Set(log.failed)], page: result.value };
  } finally {
    conn.listeners.splice(conn.listeners.indexOf(listener), 1);
    await conn.send('Target.disposeBrowserContext', { browserContextId }).catch(() => {});
  }
}
