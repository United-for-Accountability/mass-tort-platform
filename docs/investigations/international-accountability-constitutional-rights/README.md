# International War Crimes Accountability, Constitutional Rights and Human Sovereignty — Independent Legal Research Project

**Short name:** IACR project
**Classification:** Independent legal research (not a lawsuit, not a pre-litigation case)
**Status:** Draft research completed to the defined scope — independent counsel review pending
**Research docket:** [Issue #56](https://github.com/United-for-Accountability/mass-tort-platform/issues/56)
**Opened:** December 1, 2026
**Public page:** `/cases/international-accountability-constitutional-rights` (research description only)

> **No complaint has been filed, and none is authorized.** These materials identify legal barriers, historical practice and possible lawful pathways. They do not accuse any person of a crime, do not determine guilt, and are not legal advice. Nothing here is a finding that any government, official, company or individual acted unlawfully.

## Visibility notice

This repository is **public**. Everything in this folder becomes publicly readable on GitHub once pushed. These files therefore contain only public-source legal research. They contain **no** confidential evidence, no personal data about victims or witnesses, and no named accusations against individuals. The website build does not serve files under `docs/`; only the research-description page at `/cases/international-accountability-constitutional-rights` is deployed. Whether draft memoranda should move to a private repository before counsel review is an open leadership decision (LD-25 in [51](51-leadership-decision-register.md)).

## Start here

- [01 — Master research index](01-master-research-index.md): every deliverable, its file and status.
- [55 — Requirements traceability and validation report](55-requirements-traceability-and-validation.md): each assignment requirement mapped to where it is addressed.
- [56 — Final implementation and completion report](56-final-implementation-report.md).

## Machine-readable registers

| File | Contents |
| --- | --- |
| [registers/sources.json](registers/sources.json) | Every cited source with verification level (V1 read, V2 secondary-confirmed, R recalled, FAILED) and check date |
| [registers/barriers.json](registers/barriers.json) | Federal statutory (FSB) and constitutional (CB) barriers, exceptions, gaps and mechanisms with funding-barrier classification |
| [registers/cooperation-events.json](registers/cooperation-events.json) | Historical U.S. cooperation and restriction events (HCE) |
| [registers/research-items.json](registers/research-items.json) | Constitutional questions (CQ), unresolved questions (UQ), legal pathways (LP), causes of action (COA), legislative alternatives (LR), leadership decisions (LD) |

`tests/iacr-research.test.mjs` validates the registers' schemas, identifiers, cross-references and document links on every `npm test`.

## Verification levels

| Level | Meaning |
| --- | --- |
| **V1** | Source text retrieved and read on the check date |
| **V2** | Proposition confirmed through reputable secondary reporting; primary text not read |
| **R** | Recalled citation; not re-checked in this session. **Must be verified before reliance** |
| **FAILED** | Retrieval attempted and failed; proposition not verified |

## Claim classification used throughout

Established law · Verified fact · Disputed allegation · Legal interpretation · Novel theory · Moral principle · Legislative proposal · Unresolved question.

## Relationship to the Cordova 2028 campaign

The Cordova 2028 campaign has published a proposed Executive Order 2029-01. UFA analyzes that proposal as an outside document ([11](11-eo-2029-01-legal-dependency-crosswalk.md)) and does not edit it. UFA's research conclusions do not depend on any election outcome, and no campaign official or donor directs them. See [03](03-institutional-independence-framework.md).
