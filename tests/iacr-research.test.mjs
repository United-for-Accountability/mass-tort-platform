// Validation for the International War Crimes Accountability, Constitutional Rights
// and Human Sovereignty research project (issue #56).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = join(root, 'docs/investigations/international-accountability-constitutional-rights');
const regDir = join(docsDir, 'registers');
const pagePath = join(root, 'pages/cases/international-accountability-constitutional-rights/index.js');

const readJson = (name) => JSON.parse(readFileSync(join(regDir, name), 'utf8'));
const mdFiles = readdirSync(docsDir).filter((f) => f.endsWith('.md'));
const docByNumber = (nn) => {
  const f = mdFiles.find((m) => m.startsWith(`${nn}-`));
  assert.ok(f, `document ${nn} exists`);
  return readFileSync(join(docsDir, f), 'utf8');
};
const sources = readJson('sources.json').sources;
const sourceIds = new Set(sources.map((s) => s.id));
const VERIFICATION = new Set(['V1', 'V2', 'R', 'FAILED']);

function assertUnique(ids, label) {
  assert.equal(new Set(ids).size, ids.length, `${label} identifiers are unique`);
}

test('all 56 numbered deliverables and the README exist', () => {
  for (let i = 1; i <= 56; i += 1) {
    const nn = String(i).padStart(2, '0');
    assert.ok(mdFiles.some((f) => f.startsWith(`${nn}-`)), `deliverable ${nn} present`);
  }
  assert.ok(mdFiles.includes('README.md'));
});

test('every deliverable states its project and status', () => {
  for (const f of mdFiles.filter((m) => /^\d\d-/.test(m))) {
    const text = readFileSync(join(docsDir, f), 'utf8');
    assert.match(text, /^# \d\d — /, `${f} has a numbered title`);
    assert.match(text, /issue #56/, `${f} references issue #56`);
  }
});

test('source register schema', () => {
  assertUnique(sources.map((s) => s.id), 'source');
  for (const s of sources) {
    assert.match(s.id, /^SRC-\d{3}$/);
    assert.ok(s.title && s.title.length > 5, `${s.id} title`);
    assert.match(s.url, /^https:\/\//, `${s.id} url`);
    assert.ok(VERIFICATION.has(s.verification), `${s.id} verification level`);
    assert.match(s.checked_on, /^\d{4}-\d{2}-\d{2}$/, `${s.id} checked_on`);
  }
});

test('barrier register schema and cross-references', () => {
  const { entries, funding_classes: classes } = readJson('barriers.json');
  assertUnique(entries.map((e) => e.id), 'barrier');
  for (const e of entries) {
    assert.match(e.id, /^(FSB|CB)-\d{2}$/);
    assert.ok(['barrier', 'exception', 'gap', 'mechanism'].includes(e.kind), `${e.id} kind`);
    assert.ok(VERIFICATION.has(e.verification), `${e.id} verification`);
    assert.ok(e.funding_class.length > 0, `${e.id} funding class`);
    for (const c of e.funding_class) assert.ok(classes[String(c)], `${e.id} class ${c}`);
    for (const s of e.sources) assert.ok(sourceIds.has(s), `${e.id} source ${s} exists`);
    assert.ok(docByNumber(e.doc).includes(e.id), `${e.id} documented in ${e.doc}`);
  }
});

test('cooperation event register schema and cross-references', () => {
  const { events, mechanisms } = readJson('cooperation-events.json');
  assertUnique(events.map((e) => e.id), 'event');
  const doc12 = docByNumber('12');
  for (const e of events) {
    assert.match(e.id, /^HCE-\d{2}$/);
    assert.ok(['cooperation', 'restriction', 'mixed'].includes(e.direction), `${e.id} direction`);
    for (const m of e.mechanism) assert.ok(mechanisms.includes(m), `${e.id} mechanism ${m}`);
    for (const s of e.sources) assert.ok(sourceIds.has(s), `${e.id} source ${s}`);
    assert.ok(VERIFICATION.has(e.verification), `${e.id} verification`);
    assert.ok(doc12.includes(e.id), `${e.id} in register document`);
  }
});

test('research items are unique and documented where declared', () => {
  const items = readJson('research-items.json');
  const groups = {
    constitutional_questions: /^CQ-\d{2}$/,
    unresolved_questions: /^UQ-\d{2}$/,
    pathways: /^LP-\d{2}$/,
    causes_of_action: /^COA-\d{2}$/,
    legislative_alternatives: /^LR-\d{2}$/,
    leadership_decisions: /^LD-\d{2}$/,
  };
  for (const [group, pattern] of Object.entries(groups)) {
    const list = items[group];
    assert.ok(Array.isArray(list) && list.length > 0, `${group} present`);
    assertUnique(list.map((i) => i.id), group);
    for (const item of list) {
      assert.match(item.id, pattern);
      const doc = item.doc || '51';
      assert.ok(docByNumber(doc).includes(item.id), `${item.id} documented in ${doc}`);
    }
  }
  const required = items.leadership_decisions.filter((d) => d.status === 'requires-separate-approval');
  for (const label of ['petition', 'personal information', 'donations', 'Filing litigation', 'criminal referrals']) {
    assert.ok(required.some((d) => d.title.includes(label)), `"${label}" requires separate approval`);
  }
});

test('relative links in research documents resolve', () => {
  for (const f of mdFiles) {
    const text = readFileSync(join(docsDir, f), 'utf8');
    for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const path = target.split('#')[0];
      assert.ok(existsSync(join(docsDir, path)), `${f} links to existing ${target}`);
    }
  }
});

test('research documents contain no personal contact data', () => {
  for (const f of mdFiles) {
    const text = readFileSync(join(docsDir, f), 'utf8');
    assert.doesNotMatch(text, /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, `${f} has no email address`);
    assert.doesNotMatch(text, /\(\d{3}\)\s?\d{3}-\d{4}|\b\d{3}-\d{3}-\d{4}\b/, `${f} has no phone number`);
  }
});

test('public page is research-only with no intake, petition or fundraising', () => {
  const page = readFileSync(pagePath, 'utf8');
  assert.match(page, /no lawsuit has been filed or authorized/);
  assert.match(page, /Independent counsel review/);
  assert.match(page, /not a lawsuit, a class action or a mass tort/);
  for (const forbidden of [/<form/i, /<input/i, /fetch\(/, /\/declaration/, /\/api\//, /donat(e|ion) now/i, /sign the petition/i]) {
    assert.doesNotMatch(page, forbidden, `page must not contain ${forbidden}`);
  }
  assert.ok(!existsSync(join(dirname(pagePath), 'declaration.js')), 'no declaration route');
});

test('public page is listed in the docket, sitemap and llms index', () => {
  const href = '/cases/international-accountability-constitutional-rights';
  assert.ok(readFileSync(join(root, 'pages/cases/index.js'), 'utf8').includes(`href="${href}"`));
  assert.ok(readFileSync(join(root, 'public/sitemap.xml'), 'utf8').includes(href));
  assert.ok(readFileSync(join(root, 'public/llms.txt'), 'utf8').includes(href));
});
