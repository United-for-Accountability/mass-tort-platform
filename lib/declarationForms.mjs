// Server-side registry of public declaration forms. The browser sends only a
// formId; the collection, case labels and server-controlled fields come from
// here so a visitor cannot write to arbitrary collections or forge review state.

const legacyCase = (collection, caseSlug, caseTitle) => ({
  collection,
  caseSlug,
  caseTitle,
  requiredTrue: ['consent_checked'],
  requiredText: ['signature_name'],
});

export const declarationForms = {
  housing: legacyCase('DeclarationOfHousingInjustice', 'housing', 'Housing Injustice Lawsuit'),
  healthcare: legacyCase('DeclarationOfHealthcareHarm', 'healthcare', 'Healthcare Harm Lawsuit'),
  'institutional-abuse': legacyCase('DeclarationOfInstitutionalBetrayal', 'institutional-abuse', 'Institutional Betrayal Lawsuit'),
  environment: legacyCase('DeclarationOfEnvironmentalExtraction', 'environment', 'Environmental & Extraction Lawsuit'),
  constitutional: legacyCase('DeclarationOfCivilConstitutionalViolations', 'constitutional', 'Civil & Constitutional Violations'),
  'unauthorized-rule': legacyCase('DeclarationOfUnauthorizedRule', 'unauthorized-rule', 'Declaration of Unauthorized Rule'),
  'we-recognize-palestine': legacyCase('DeclarationOfPalestineRecognition', 'we-recognize-palestine', 'Declaration to Recognize Palestine'),
  'ending-the-estate-inheritance-tax': legacyCase('DeclarationOfEstateInheritanceTax', 'ending-the-estate-inheritance-tax', 'Declaration to End the Estate Inheritance Tax'),
  'corporate-congressional-influence-and-systemic-disenfranchisement': legacyCase(
    'DeclarationOfCorporateCongressionalInfluence',
    'corporate-congressional-influence-and-systemic-disenfranchisement',
    'Declaration Against Corporate Congressional Influence',
  ),
  'data-center-water-rights': {
    collection: 'DeclarationOfEnvironmentalExtraction',
    caseSlug: 'data-center-water-rights',
    caseTitle: 'Data Center Water Rights & Community Harm Investigation',
    fixed: { intakeCategory: 'data-center-water-rights' },
    requiredTrue: ['consentChecked'],
    requiredText: ['signatureName'],
    requiredList: ['harmTypes'],
  },
  'privacy-surveillance-rights': {
    collection: 'DeclarationOfCivilConstitutionalViolations',
    caseSlug: 'privacy-surveillance-rights',
    caseTitle: 'Privacy, Surveillance & Corporate Control Investigation',
    fixed: { intakeCategory: 'privacy-surveillance-rights' },
    requiredTrue: ['truthAttestation', 'consentChecked'],
    requiredText: ['signatureName'],
    requiredList: ['systemTypes', 'harmTypes'],
  },
  'federal-privatization-public-authority': {
    collection: 'DeclarationOfUnauthorizedRule',
    caseSlug: 'federal-privatization-public-authority',
    caseTitle:
      "The People's Government: Investigation Into Federal Privatization, Private Control, and the Transfer of Public Authority",
    fixed: { intakeCategory: 'federal-privatization-public-authority', verificationStatus: 'unverified' },
    requiredTrue: ['noProhibitedMaterial', 'consentChecked'],
    requiredText: ['signatureName'],
    requiredList: ['submissionCategories'],
  },
  'federal-tort-claims-act': {
    collection: 'DeclarationOfFTCAMajorityChallenge',
    caseSlug: 'federal-tort-claims-act',
    caseTitle: 'Revocation of the Federal Tort Claims Act',
    fixed: {
      activationMode: 'verified-majority-support',
      thresholdType: 'verified-us-adult-majority',
      verification_status: 'pending-review',
      counted_toward_threshold: false,
    },
    requiredTrue: [
      'consent_checked',
      'adult_attestation',
      'us_population_attestation',
      'verification_acknowledgement',
      'court_respect_acknowledgement',
    ],
    requiredText: ['signature_name'],
  },
};

const MAX_FIELDS = 80;
const MAX_TEXT = 20000;
const MAX_LIST = 100;
const KEY_PATTERN = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;
// Fields only the server or reviewers may set.
const RESERVED = new Set([
  'submittedAt', 'clientSignedAt', 'caseSlug', 'caseTitle', 'intakeCategory',
  'verificationStatus', 'verification_status', 'counted_toward_threshold', 'review_note',
  'activationMode', 'thresholdType', 'authority_file', 'authority_file_url', 'authority_file_path',
]);

function cleanValue(value) {
  if (typeof value === 'string') return value.length > MAX_TEXT ? undefined : value.trim();
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
  if (Array.isArray(value)) {
    if (value.length > MAX_LIST || value.some((item) => typeof item !== 'string' || item.length > 500)) return undefined;
    return value.map((item) => item.trim());
  }
  if (value === null) return null;
  return undefined;
}

// Returns { error } or { record } (the fields to store, minus server timestamps).
export function buildDeclarationRecord(formId, data) {
  const form = Object.hasOwn(declarationForms, formId) ? declarationForms[formId] : null;
  if (!form) return { error: 'Unknown declaration form.' };
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { error: 'Invalid submission.' };

  const entries = Object.entries(data);
  if (entries.length > MAX_FIELDS) return { error: 'Too many fields.' };

  const record = {};
  for (const [key, value] of entries) {
    if (!KEY_PATTERN.test(key) || RESERVED.has(key)) continue;
    const cleaned = cleanValue(value);
    if (cleaned === undefined) return { error: `Invalid value for ${key}.` };
    record[key] = cleaned;
  }

  if ((form.requiredTrue || []).some((key) => record[key] !== true)) {
    return { error: 'Required attestations and consent were not completed.' };
  }
  if ((form.requiredText || []).some((key) => typeof record[key] !== 'string' || !record[key])) {
    return { error: 'A typed signature is required.' };
  }
  if ((form.requiredList || []).some((key) => !Array.isArray(record[key]) || record[key].length === 0)) {
    return { error: 'Please complete all required selections.' };
  }

  return {
    form,
    record: { ...record, ...(form.fixed || {}), caseSlug: form.caseSlug, caseTitle: form.caseTitle },
  };
}
