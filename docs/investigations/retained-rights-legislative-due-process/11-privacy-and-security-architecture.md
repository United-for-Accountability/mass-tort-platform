# 11 — Public Authorization Privacy and Security Architecture

**Project:** RLDP initiative · **Status:** HOLD — design only; **nothing built or activated** · **Last verified:** 2026-12-12

> This document designs, but does not activate, a public authorization system. No production database migration, collection form, identity-verification integration or public enrollment is created. Any of those requires separate approval (DEC-12).

## 1. Relationship to existing designs

This design adopts the IACR participation architecture ([IACR 26](../international-accountability-constitutional-rights/26-privacy-preserving-participation-architecture.md)) as its baseline: an independent verifier issues blind-signed eligibility credentials; a per-person, per-initiative nullifier prevents double counting; the operator stores no identity next to support. The sections below add what the Majority Public Authorization Standard specifically requires: withdrawal, authorization periods, material-change versioning, conservative certification and a campaign-specific separation rule.

## 2. Hard requirements (from the directive)

| Requirement | Design response |
| --- | --- |
| No political affiliation required | Not collected anywhere |
| No publication of individual identities | Only aggregate counts are published |
| No unnecessary sensitive information | Verifier collects only what eligibility needs, transiently; operator collects none |
| No centralized political identity database | Identity (at the verifier) and support (at the operator) are held by separate parties and cannot be joined without both parties' keys plus collusion; neither alone can produce a supporter list |
| No exposure to employers, agencies, political organizations or commercial entities | No data sharing; no marketing use; data minimization makes compelled disclosure low-yield |
| Consent withdrawal | Participant holds a private withdrawal token generated at authorization (§4) |

## 3. Components

| Component | Operated by | Knows identity? | Knows support? |
| --- | --- | --- | --- |
| Eligibility verifier | Independent organization, not the campaign, UFA or any agency | Yes, transiently | No |
| Credential issuance | Verifier, using blind signatures | — | No |
| Authorization ledger | Independent operator under contract; campaign has read-only aggregate access | No | Yes, per nullifier |
| Auditor | Independent firm or academic team | Sample access under confidentiality | Sample access |
| Public dashboard | Ledger operator | No | Aggregates only |
| Offline channel | Accredited community partners and notaries | Yes, transiently | Paper form sealed and forwarded for scanning; partner does not keep copies |

## 4. Authorization lifecycle

1. **Verify:** person proves adulthood and residence to the verifier (document check, assisted in-person verification, or other approved route). No ID? Use partner-assisted attestation with a sampling audit.
2. **Credential:** verifier blind-signs a credential. The verifier never learns which initiative it will be used for.
3. **Authorize:** person submits {initiative ID, record version, nullifier, credential signature}. The ledger rejects duplicate nullifiers for the same initiative.
4. **Withdrawal token:** the person's device or paper receipt holds a secret that can later cancel that nullifier. The ledger stores only a hash of the token.
5. **Withdraw:** person submits the token; the entry is marked withdrawn and removed from S.
6. **Material change:** a new record version opens a new count. Earlier authorizations do not carry over unless the change is assessed as non-material ([08](08-majority-public-authorization-standard.md) §5).
7. **Expiry:** at period end, the ledger closes; per-nullifier records are deleted after the audit and challenge period; only aggregates remain.

## 5. Integrity controls

| Threat | Control |
| --- | --- |
| Duplicate participation | Nullifier per person per initiative |
| Fraudulent identities | Verifier standards; audit sampling; S_cert subtracts the audited invalid rate ([08](08-majority-public-authorization-standard.md) §3) |
| Bots and automation | Verification precedes credential; rate limits at the verifier |
| Insider manipulation of counts | Append-only ledger with published hash chain; independent audit; public challenge process |
| Verifier compromise | Separate keys; short retention; incident response (§7) |
| Coercion (employer, family) | Private participation; withdrawal at any time; no receipts that prove *how* a person participated to third parties beyond their own withdrawal secret |
| Compelled disclosure (subpoena) | Data minimization; counsel review of associational-privacy protections (*NAACP v. Alabama*, *Americans for Prosperity Foundation v. Bonta*, R, see IACR 26) |
| Participant death or relocation | Handled by rules in [09](09-population-denominator-methodology.md) §4 |

## 6. Accessibility

WCAG 2.2 AA; plain language; Spanish and other most-spoken languages; phone, mail and in-person channels; assisted participation for disabled, institutionalized and incarcerated people under counsel-approved procedures; verification routes for people without government ID or a fixed address.

## 7. Retention, deletion and incident response

| Data | Holder | Retention |
| --- | --- | --- |
| Identity documents and data | Verifier | Delete within 30 days of verification, except audit samples under seal |
| Credentials | Participant | Participant controls |
| Nullifier records | Ledger | Period + audit + challenge window; then deleted |
| Aggregates | Public | Permanent |
| Logs | Each party | Minimal; no IP addresses stored beyond transient rate limiting |

Incident response: 72-hour internal escalation; notification under applicable state breach laws (R); public notice if aggregate integrity is affected; independent post-incident review.

## 8. Assessment of the existing participation infrastructure

The directive asks whether integration with the existing public participation infrastructure would add risk. **It would.**

| Existing component | What it does (V1, read from repository code) | Conflict with this design |
| --- | --- | --- |
| FTCA consent challenge declaration (`pages/cases/federal-tort-claims-act/declaration.js`, SRC-060) | Writes full name, email, phone, city and state, a free-text statement and adult-majority attestations to a Firestore collection | Identity stored next to a political position in one database: the centralized identity pattern this design forbids |
| People's Last Resort declaration (`pages/cases/peoples-last-resort/declaration.js`, SRC-061) | Collects full name, email, phone and location with an adult-majority attestation, submitted through `/api/cases/peoples-last-resort/submit` and held for later verification | Same pattern: identity and position stored together |
| Other `/declaration` forms (e.g., federal privatization) | Evidence and testimony intake | Different purpose (evidence); must stay separate from any authorization count |

**Recommendations (no changes made in this branch):**

1. Do not integrate any authorization system with the existing Firestore collections, forms or APIs (DEC-12).
2. Never count existing declarations toward any authorization threshold. They were not collected under this standard's record, verification or privacy rules.
3. Review the existing forms' retention, access controls and public statements against this design and the IACR independence framework (DEC-13, RSK-05). That review is outside this initiative's scope and requires a separate decision.

## 9. Legal review items

State privacy laws; biometric laws (avoid biometrics); data-breach laws; accessibility law; FEC rules on campaign use of data and on foreign-national participation (CLM-39); public-records exposure if a future administration operates any component (agency records may be subject to FOIA and the Privacy Act, R) — a strong reason for an independent operator.
