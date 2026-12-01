# 18 — Executive Branch Records and Evidence Preservation Framework

**Project:** IACR (issue #56) · **Status:** Draft framework, counsel review pending · **Last verified:** 2026-12-01

> **No records request of any kind is authorized by this assignment.** This framework describes lawful mechanisms for future use. UFA does not obtain records through unauthorized access, and does not accept leaked classified material.

## 1. Records categories of interest

Government directives; executive communications; military authorization records; foreign-assistance and arms-transfer records (including AECA § 36 notifications); government contracts; financial records; civilian-casualty assessments; internal legal warnings; relevant intelligence assessments; records on continuing or suspending assistance (Leahy, § 502B, § 620I determinations); and potential evidence of obstruction or concealment.

## 2. Lawful acquisition mechanisms

| Mechanism | Legal basis | Who may use it | Key limits |
| --- | --- | --- | --- |
| Freedom of Information Act | 5 U.S.C. § 552 | Any person | Exemptions 1 (classified), 3 (statutes), 5 (deliberative and attorney-client), 6 and 7(C) (privacy), 7(E) (techniques); Glomar responses |
| Presidential and Federal Records Acts | 44 U.S.C. §§ 2201–2209, 3101 et seq. | Preservation duties on government; PRA access five years after an administration ends | Unlawful destruction may be reported to the Archivist |
| Congressional records | Hearings, reports, CRS (publicly released), AECA § 36 notices | Public | Classified annexes unavailable |
| Court records | PACER; unsealed filings | Public | Sealing orders; protective orders |
| Inspector general reports | IG Act | Public versions | Redactions |
| GAO reports | 31 U.S.C. § 719 | Public | — |
| International records | UN Human Rights Council commissions, OHCHR, ICC public filings | Public | Must not provide "support" to ICC (§ 7423 binds governments, not UFA). Sanctions limit dealings with designated persons ([08](08-executive-orders-and-sanctions-register.md)). |
| Authorized discovery | Fed. R. Civ. P. 26–37 | Litigants only | Requires a filed case (not authorized) |
| Judicially authorized evidence collection | Warrants, subpoenas, 28 U.S.C. § 1782 (for foreign tribunals, but barred for the ICC by § 7423(b)) | Government; litigants | — |

## 3. Restrictions

- **Classification:** EO 13526 (R). Unauthorized possession or disclosure may violate 18 U.S.C. §§ 793, 798 (R). UFA will not solicit or hold classified information.
- **State secrets privilege:** *United States v. Reynolds*, 345 U.S. 1 (1953); *United States v. Zubaydah*, 595 U.S. 195 (2022) (R).
- **CIPA** in criminal cases (FSB-37).
- **Grand jury secrecy**, Fed. R. Crim. P. 6(e) (FSB-38).
- **Privacy Act**, 5 U.S.C. § 552a, for records about individuals.
- **Attorney-client privilege and deliberative-process privilege.**
- **Admissibility:** authentication (Fed. R. Evid. 901–902), hearsay, chain of custody.

## 4. Evidence integrity and chain-of-custody standard (for any future authorized collection)

1. **Source provenance:** record where, when, from whom and by what lawful means each item was obtained.
2. **Hashing:** compute SHA-256 on receipt. Keep originals read-only.
3. **Custody log:** every access, copy and transfer, with person, time and purpose.
4. **Separation:** keep verified records apart from leads and allegations. Use status labels from the existing UFA investigation conventions (Verified, Under investigation, Disputed, Unverified, Legally unresolved, Corrected, Closed).
5. **Minimization:** collect no personal data beyond the research need ([26](26-privacy-preserving-participation-architecture.md)).
6. **Secure storage:** encrypted at rest. Access limited to named reviewers. **Never in this public repository.**
7. **Open-source material:** capture full page with URL, timestamp and archival copy (e.g., Internet Archive). Follow the Berkeley Protocol on Digital Open Source Investigations (2022, OHCHR) (R) as best practice.
8. **Witness material:** only with informed consent, and under counsel ([45](45-witness-and-whistleblower-protection.md)).

## 5. Preservation advocacy (lawful)

- Publicly call for agencies to preserve records under the Federal Records Act.
- Encourage congressional preservation letters.
- Litigation holds arise only once litigation is reasonably anticipated. None exists now.

## 6. Prohibited

Unauthorized access to systems. Pretexting. Encouraging leaks of classified information. Purchasing stolen data. Contacting government employees to induce disclosure in breach of law. Publishing personal data of officials or witnesses.

## Register cross-reference

Items tracked in [registers/research-items.json](registers/research-items.json):

- **LP-15** — FOIA, inspector general and congressional oversight records pathways
