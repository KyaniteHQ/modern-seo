// Shared report shape. Every report says what ran, what did not, and why.

const ORDER = ['blocker', 'fix', 'check', 'info'];
const LABEL = { blocker: 'BLOCKER', fix: 'FIX', check: 'CHECK', info: 'INFO' };

export class Report {
  constructor(tool, target) {
    this.data = { tool, target, date: new Date().toISOString(), facts: {}, findings: [], ran: [], skipped: [] };
  }
  fact(key, value) { this.data.facts[key] = value; }
  /** blocker: stops indexing or AI use. fix: a clear fault. check: needs a person to decide. info: no action. */
  add(level, id, message, { evidence, source } = {}) { this.data.findings.push({ level, id, message, ...(evidence !== undefined && { evidence }), ...(source && { source }) }); }
  ran(what) { this.data.ran.push(what); }
  skip(what, why) { this.data.skipped.push({ what, why }); }
  has(level) { return this.data.findings.some((f) => f.level === level); }

  print(asJson) {
    const d = this.data;
    d.findings.sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level));
    if (asJson) { console.log(JSON.stringify(d, null, 2)); return; }
    // Text from a page must not be able to forge lines of this report.
    const one = (x) => String(x).replace(/[\p{Cc}\p{Zl}\p{Zp}\s]+/gu, ' ').trim();
    const out = [`${d.tool}: ${d.target}`, `checked ${d.date}`, ''];
    for (const [k, v] of Object.entries(d.facts)) {
      if (Array.isArray(v)) { out.push(`${k}:`); v.forEach((x) => out.push(`  ${one(x)}`)); if (!v.length) out.push('  (none)'); } else out.push(`${k}: ${one(v)}`);
    }
    out.push('', 'FINDINGS');
    if (!d.findings.length) out.push('  none from the checks that ran');
    for (const f of d.findings) {
      out.push(`  [${LABEL[f.level]}] ${one(f.message)}`);
      if (f.evidence !== undefined) [].concat(f.evidence).forEach((e) => out.push(`      evidence: ${one(e)}`));
      if (f.source) out.push(`      source: ${f.source}`);
    }
    out.push('', 'RAN', ...d.ran.map((r) => `  ${r}`));
    out.push('', 'NOT CHECKED', ...(d.skipped.length ? d.skipped.map((s) => `  ${one(s.what)}: ${one(s.why)}`) : ['  nothing skipped']));
    console.log(out.join('\n'));
  }
  /** 0: ran, no blocker. 1: ran, found a blocker. */
  get exitCode() { return this.has('blocker') ? 1 : 0; }
}

/** Reads "--name value", "--flag" and one positional. Unknown options are errors, so typos never pass silently. */
export function parseArgs(argv, spec) {
  const opts = {};
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { rest.push(a); continue; }
    const name = a.slice(2);
    if (!(name in spec)) throw new Error(`Unknown option: ${a}`);
    if (spec[name] === 'flag') opts[name] = true;
    else {
      const v = argv[++i];
      if (v === undefined || v.startsWith('--')) throw new Error(`${a} needs a value`);
      if (spec[name] === 'number' && !(Number(v) >= 0)) throw new Error(`${a} needs a number`);
      if (spec[name] === 'list') (opts[name] ??= []).push(v);
      else opts[name] = spec[name] === 'number' ? Number(v) : v;
    }
  }
  return { opts, rest };
}

/** Runs a tool's main function; anything that stops the check exits 2, never 0. */
export async function runCli(usage, main) {
  const major = Number(process.versions.node.split('.')[0]);
  if (major < 20) { console.error(`Could not run: Node 20 or newer is needed (this is ${process.versions.node}).`); process.exitCode = 2; return; }
  if (process.argv.includes('--help')) { console.log(usage); return; }
  try { process.exitCode = await main(process.argv.slice(2)); } catch (e) { console.error(`Could not run: ${e.message}\n\n${usage}`); process.exitCode = 2; }
}
