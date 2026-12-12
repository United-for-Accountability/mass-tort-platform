// Validation for the Retained Human Rights, Legislative Due Process and Majority
// Public Authorization research initiative (RLDP). Status: HOLD.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const slug = 'retained-rights-legislative-due-process';
const docsDir = join(root, 'docs/investigations', slug);
const regDir = join(docsDir, 'registers');
const readJson = (name) => JSON.parse(readFileSync(join(regDir, name), 'utf8'));
const mdFiles = readdirSync(docsDir).filter((f) => f.endsWith('.md'));
const read = (f) => readFileSync(join(docsDir, f), 'utf8');
const allText = mdFiles.map(read).join('\n');
const docByNumber = (nn) => {
  const f = mdFiles.find((m) => m.startsWith(`${nn}-`));
  assert.ok(f, `document ${nn} exists`);
  return read(f);
};
const VERIFICATION = new Set(['V1', 'V2', 'R', 'FAILED']);
const unique = (ids, label) => assert.equal(new Set(ids).size, ids.length, `${label} identifiers are unique`);

const { sources } = readJson('sources.json');
const { cases } = readJson('cases.json');
const { claims, classifications } = readJson('claims.json');
const { decisions, statuses } = readJson('decisions.json');
const { risks, levels } = readJson('risks.json');
const sourceIds = new Set(sources.map((s) => s.id));
const caseIds = new Set(cases.map((c) => c.id));
const claimIds = new Set(claims.map((c) => c.id));
const decisionIds = new Set(decisions.map((d) => d.id));
const riskIds = new Set(risks.map((r) => r.id));

const RETAINED = ['01', '02', '03', '04', '05', '06', '07', '12', '13', '15', '16', '17', '18', '19', '20', '21', '23'];
const CAMPAIGN = ['08', '09', '10', '11', '14', '22'];

test('retained UFA deliverables and the README exist with HOLD status', () => {
  for (const nn of RETAINED) {
    const text = docByNumber(nn);
    assert.match(text, new RegExp(`^# ${nn} — `), `${nn} has a numbered title`);
    assert.match(text, /\*\*Project:\*\* RLDP initiative/, `${nn} names the project`);
    assert.match(text, /HOLD/, `${nn} states HOLD status`);
  }
  assert.match(read('README.md'), /\*\*Status:\*\* \*\*HOLD\*\*/);
});

test('source register schema', () => {
  unique(sources.map((s) => s.id), 'source');
  for (const s of sources) {
    assert.match(s.id, /^SRC-\d{3}$/);
    assert.match(s.url, /^https:\/\//, `${s.id} url`);
    assert.ok(VERIFICATION.has(s.verification), `${s.id} verification`);
    assert.match(s.checked_on, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test('case register covers every required case with all fields', () => {
  unique(cases.map((c) => c.id), 'case');
  const fields = ['facts', 'question', 'holding', 'reasoning', 'separate_opinions', 'status', 'treatment', 'applicability', 'limitations', 'counterarguments'];
  for (const c of cases) {
    assert.match(c.id, /^CASE-\d{2}$/);
    assert.ok(['supports', 'undermines', 'mixed', 'context'].includes(c.effect), `${c.id} effect`);
    assert.ok(VERIFICATION.has(c.verification), `${c.id} verification`);
    assert.match(c.url, /^https:\/\//);
    for (const f of fields) assert.ok(String(c[f] || '').length > 0, `${c.id} ${f}`);
  }
  const required = ['Londoner', 'Bi-Metallic', 'Slaughter-House', 'Lochner', 'West Coast Hotel', 'Carolene Products', 'Lee Optical', 'Griswold', 'Roth', 'Mathews', 'Glucksberg', 'Dobbs', 'Penn Central', 'Lucas', 'Eastern Enterprises', 'Lingle', 'Beach Communications', 'Noerr', 'Pennington'];
  for (const name of required) assert.ok(cases.some((c) => c.required && c.name.includes(name)), `required case ${name}`);
  assert.ok(cases.some((c) => c.effect === 'undermines'), 'adverse authority is recorded');
  for (const c of cases) assert.ok(docByNumber('04').includes(c.id), `${c.id} in register document`);
});

test('every claim has a classification, verification and resolvable authorities', () => {
  unique(claims.map((c) => c.id), 'claim');
  for (const c of claims) {
    assert.match(c.id, /^CLM-\d{2}$/);
    assert.ok(classifications.includes(c.classification), `${c.id} classification`);
    assert.ok(VERIFICATION.has(c.verification), `${c.id} verification`);
    assert.ok(c.authorities.length > 0, `${c.id} has authority`);
    for (const a of c.authorities) assert.ok(sourceIds.has(a) || caseIds.has(a), `${c.id} authority ${a} exists`);
    assert.ok(docByNumber(c.doc), `${c.id} primary doc exists`);
    assert.ok(docByNumber('17').includes(c.id), `${c.id} in claim register document`);
  }
});

test('decision and risk registers', () => {
  unique(decisions.map((d) => d.id), 'decision');
  unique(risks.map((r) => r.id), 'risk');
  for (const d of decisions) {
    assert.match(d.id, /^DEC-\d{2}$/);
    assert.ok(statuses.includes(d.status), `${d.id} status`);
    assert.ok(docByNumber('18').includes(d.id));
  }
  for (const r of risks) {
    assert.match(r.id, /^RSK-\d{2}$/);
    assert.ok(levels.includes(r.likelihood) && levels.includes(r.severity), `${r.id} levels`);
    assert.ok(docByNumber('19').includes(r.id));
  }
  const gated = decisions.filter((d) => d.status === 'requires-separate-approval').map((d) => d.title).join(' ');
  for (const label of ['litigation', 'external parties', 'public education page', 'Merging']) {
    assert.ok(gated.includes(label), `"${label}" requires separate approval`);
  }
});

test('every identifier cited in the documents exists in a register', () => {
  const sets = { SRC: sourceIds, CASE: caseIds, CLM: claimIds, DEC: decisionIds, RSK: riskIds };
  for (const [prefix, set] of Object.entries(sets)) {
    const pattern = new RegExp(`\\b${prefix}-\\d{2,3}\\b`, 'g');
    for (const id of new Set(allText.match(pattern) || [])) assert.ok(set.has(id), `${id} is registered`);
  }
});

test('campaign-governance materials are kept out of UFA research', () => {
  for (const nn of CAMPAIGN) assert.ok(!mdFiles.some((f) => f.startsWith(`${nn}-`)), `campaign document ${nn} is not in this folder`);
  assert.doesNotMatch(allText, /S_min = floor/, 'the campaign threshold formula is not defined here');
  assert.doesNotMatch(allText, /majority (authorization|threshold) is (a|an existing) constitutional requirement/i);
  for (const d of decisions.filter((x) => ['DEC-02', 'DEC-03', 'DEC-05', 'DEC-06', 'DEC-08', 'DEC-09', 'DEC-12', 'DEC-16', 'DEC-19'].includes(x.id))) {
    assert.equal(d.status, 'transferred-to-campaign', `${d.id} is transferred`);
  }
  const adoption = docByNumber('23');
  assert.match(adoption, /no adoption decision has been made/);
  assert.equal(decisions.find((x) => x.id === 'DEC-01').status, 'open', 'UFA adoption remains undecided');
});

test('relative links resolve', () => {
  for (const f of mdFiles) {
    for (const [, target] of read(f).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      assert.ok(existsSync(join(docsDir, target.split('#')[0])), `${f} links to existing ${target}`);
    }
  }
});

test('research documents contain no personal contact data', () => {
  const files = [...mdFiles.map((f) => join(docsDir, f)), ...readdirSync(regDir).map((f) => join(regDir, f))];
  for (const p of files) {
    const text = readFileSync(p, 'utf8');
    assert.doesNotMatch(text, /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, `${p} has no email address`);
    assert.doesNotMatch(text, /\(\d{3}\)\s?\d{3}-\d{4}|\b\d{3}-\d{3}-\d{4}\b/, `${p} has no phone number`);
  }
});

test('HOLD: no public page, route, form or index entry is created', () => {
  assert.ok(!existsSync(join(root, 'pages/cases', slug)), 'no public page');
  for (const f of ['pages/cases/index.js', 'public/sitemap.xml', 'public/llms.txt']) {
    const p = join(root, f);
    if (existsSync(p)) assert.ok(!readFileSync(p, 'utf8').includes(slug), `${f} does not list the held initiative`);
  }
});
