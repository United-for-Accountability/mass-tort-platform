import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDeclarationRecord, declarationForms } from '../lib/declarationForms.mjs';

const legacy = { fullName: 'Test Person', consent_checked: true, signature_name: 'Test Person' };

test('unknown or inherited form ids are rejected', () => {
  for (const id of ['nope', '__proto__', 'constructor', 'toString', undefined, 42]) {
    assert.ok(buildDeclarationRecord(id, legacy).error);
  }
});

test('collection and case labels come from the server, not the client', () => {
  const { form, record, error } = buildDeclarationRecord('housing', {
    ...legacy,
    caseSlug: 'forged',
    caseTitle: 'forged',
    submittedAt: 'forged',
  });
  assert.equal(error, undefined);
  assert.equal(form.collection, 'DeclarationOfHousingInjustice');
  assert.equal(record.caseSlug, 'housing');
  assert.equal(record.caseTitle, declarationForms.housing.caseTitle);
  assert.equal(record.submittedAt, undefined);
});

test('visitors cannot set review or threshold fields', () => {
  const data = {
    ...legacy,
    adult_attestation: true,
    us_population_attestation: true,
    verification_acknowledgement: true,
    court_respect_acknowledgement: true,
    verification_status: 'verified',
    counted_toward_threshold: true,
  };
  const { record } = buildDeclarationRecord('federal-tort-claims-act', data);
  assert.equal(record.verification_status, 'pending-review');
  assert.equal(record.counted_toward_threshold, false);
});

test('required consent, signature and selections are enforced', () => {
  assert.ok(buildDeclarationRecord('housing', { ...legacy, consent_checked: 'true' }).error);
  assert.ok(buildDeclarationRecord('housing', { ...legacy, signature_name: '   ' }).error);
  assert.ok(buildDeclarationRecord('federal-tort-claims-act', legacy).error);
  assert.ok(buildDeclarationRecord('data-center-water-rights', { consentChecked: true, signatureName: 'A', harmTypes: [] }).error);
  assert.equal(buildDeclarationRecord('data-center-water-rights', { consentChecked: true, signatureName: 'A', harmTypes: ['x'] }).error, undefined);
});

test('nested objects, oversized values and bad keys are rejected or dropped', () => {
  assert.ok(buildDeclarationRecord('housing', { ...legacy, extra: { nested: true } }).error);
  assert.ok(buildDeclarationRecord('housing', { ...legacy, statement: 'x'.repeat(20001) }).error);
  assert.ok(buildDeclarationRecord('housing', { ...legacy, list: Array(101).fill('a') }).error);
  const tooMany = Object.fromEntries(Array.from({ length: 81 }, (_, i) => [`f${i}`, 'v']));
  assert.ok(buildDeclarationRecord('housing', { ...legacy, ...tooMany }).error);
  const { record } = buildDeclarationRecord('housing', { ...legacy, 'a.b': 'x', __proto__x: 'y' });
  assert.equal(record['a.b'], undefined);
  assert.equal(record.__proto__x, undefined);
});
