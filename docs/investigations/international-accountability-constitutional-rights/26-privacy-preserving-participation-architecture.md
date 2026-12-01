# 26 — Privacy-Preserving Public Participation Architecture

**Project:** IACR (issue #56) · **Status:** Design proposal — **nothing built or activated** · **Last verified:** 2026-12-01

> This document describes architecture only. No form, API route, database or collection mechanism is added to the repository by this project.

## 1. Design goals

1. Count each eligible person once.
2. Know as little as possible about each person.
3. Make the count independently auditable.
4. Make it impossible for UFA, a campaign, a government or an attacker to build a list of supporters' political views from the system.
5. Be accessible to people without smartphones, internet access or government ID.

## 2. Threat model

| Threat | Example | Mitigation |
| --- | --- | --- |
| Duplicate and fraudulent participation | Bots, purchased identities | Identity verification by an independent provider; uniqueness tokens; audit sampling |
| Supporter-list exposure | Breach, subpoena, insider misuse | No storage of names next to positions; unlinkable tokens; short retention |
| Government compulsion | Subpoena for supporters' identities | Data minimization (cannot disclose what is not held); legal review of compelled-disclosure risk (*NAACP v. Alabama ex rel. Patterson*, 357 U.S. 449 (1958), R; *Americans for Prosperity Foundation v. Bonta*, 594 U.S. 595 (2021), R) |
| Campaign access | Use for voter targeting | Contractual and technical separation ([03](03-institutional-independence-framework.md)) |
| Exclusion | No ID or no internet | Offline and assisted channels; multiple verification routes |
| Coercion | Employer or family pressure | Private participation; no public lists |

## 3. Reference architecture (conceptual)

1. **Eligibility verification (separate service):** an independent verifier confirms eligibility against the chosen denominator definition. Options: identity-document check, voter-file match (for option C), or in-person assisted verification. The verifier issues a **blind-signed eligibility credential**. The verifier learns the identity but not the law supported. UFA learns the support but not the identity.
2. **Uniqueness:** each credential carries a per-person nullifier, derived from a keyed hash held only by the verifier, scoped to each review item. This prevents double-counting without revealing identity.
3. **Support record:** UFA stores only {item ID, nullifier, credential signature, timestamp}. No name, address, email or IP address is stored after the session ends.
4. **Audit:** an independent auditor verifies credential signatures and the uniqueness of nullifiers, and samples the verifier's eligibility process under a confidentiality agreement.
5. **Public dashboard:** shows the verified count versus the denominator, with audit status.

Alternatives for counsel and technical review: privacy-preserving cryptographic credentials (e.g., anonymous credential schemes); trusted-third-party verification with strict separation; and paper-based notarized participation for offline access.

## 4. Data minimization and retention

| Data | Collected? | Retention |
| --- | --- | --- |
| Name, address, ID document | Only by the independent verifier, transiently | Delete within a short, fixed period after verification (e.g., 30 days), except as required for audit |
| Eligibility credential | Yes | Until the item closes plus the audit period |
| Item support record (nullifier) | Yes | Until findings are published plus a fixed period; then aggregate counts only |
| IP addresses, device fingerprints | No (not stored); transient rate-limiting only | — |
| Written comments | Optional, anonymous by default | Published only with consent; moderated for personal data |

## 5. Legal compliance to review

State privacy laws (e.g., CCPA/CPRA, R); COPPA (no minors); biometric laws (avoid biometrics, e.g., Illinois BIPA, R); data-breach notification laws; accessibility (ADA Title III, R); and FEC rules if any candidate is mentioned.

## 6. Accessibility and multilingual participation

See [53](53-accessibility-and-public-communication-review.md). At minimum: WCAG 2.2 AA; plain language; Spanish plus the other most-spoken languages; phone and mail channels; assisted participation at community partners.

## 7. Open questions

UQ-17 (lawful basis for identity verification without creating a sensitive database); cost; and choice of verifier (must be independent of UFA and of any campaign).
