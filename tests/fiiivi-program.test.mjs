// Federal Institutional Integrity and Independent Voice program page (held).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const page = readFileSync(join(root, 'pages/cases/federal-institutional-integrity-independent-voice/index.js'), 'utf8');
const index = readFileSync(join(root, 'pages/cases/index.js'), 'utf8');

test('the program page is held: noindex and not listed on /cases', () => {
  assert.match(page, /export const RELEASED = false;/);
  assert.match(page, /RELEASED \? null : <meta name="robots" content="noindex, nofollow" \/>/);
  assert.doesNotMatch(index, /federal-institutional-integrity-independent-voice/);
});

test('the page carries the twelve protections, eight categories and ten questions', () => {
  const count = (re) => (page.match(re) || []).length;
  const block = (name) => page.split(`export const ${name} = [`)[1].split('\n];')[0];
  assert.equal((block('protections').match(/^\s{2}\['/gm) || []).length, 12);
  assert.equal((block('categories').match(/^\s{2}\['/gm) || []).length, 8);
  const questions = page.split('const questions = [')[1].split('\n];')[0];
  assert.equal((questions.match(/^\s{2}'/gm) || []).length, 10);
});

test('the page states its limits and makes no claims of endorsement or filing', () => {
  for (const phrase of [
    'No lawsuit has been filed',
    'no reviewer has endorsed',
    'Voluntary praise of a president is not, by itself, evidence of coercion',
    'if the president being challenged were Vincent Cordova',
    'No public intake is open',
  ])
    assert.ok(page.includes(phrase), phrase);
  assert.doesNotMatch(page, /@[a-z0-9-]+\.(com|org)/i, 'no email addresses on a held page');
  for (const m of page.matchAll(/'(https?:[^']+)'/g)) assert.match(m[1], /^https:\/\//);
});

test('docs record the canonical location and release checklist', () => {
  const p = join(root, 'docs/investigations/federal-institutional-integrity-independent-voice/README.md');
  assert.ok(existsSync(p));
  const doc = readFileSync(p, 'utf8');
  assert.match(doc, /Canonical record/);
  assert.match(doc, /Release checklist/);
});
