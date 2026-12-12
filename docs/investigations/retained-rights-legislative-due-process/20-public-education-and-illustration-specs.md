# 20 — Public Education and Interactive Illustration Specifications

**Project:** RLDP initiative · **Status:** HOLD — specifications only. **Nothing is built or published** (DEC-11). · **Last verified:** 2026-12-12

## 1. Content rules for every public piece

1. Every legal statement carries its status in plain words: "courts have held," "this is a proposal," "this is a moral argument," or "no court has accepted this."
2. Never say the Ninth Amendment "guarantees" livelihood, reliance or time. Say it "tells us the listed rights are not the only rights the people keep," and that courts have not treated it as a source of enforceable rights.
3. Never describe the majority threshold as a constitutional requirement, or say that reaching it would give anything legal force.
4. Present supporting and opposing authority together.
5. Projected losses are labeled projections.
6. No claim below V1 ([17](17-evidence-and-claim-register.md)).
7. No collection of personal information; no sign-up, petition or donation prompts.
8. Plain language (target grade 8), WCAG 2.2 AA, Spanish at launch.

## 2. Explainers (text)

| ID | Title (working) | Core message | Sources |
| --- | --- | --- | --- |
| E-1 | "When a law changes your livelihood: what due process covers and what it doesn't" | Individual hearings for individual decisions; the political process for general laws; why that leaves a gap | [02](02-constitutional-research-memorandum.md), [04](04-judicial-precedent-register.md) |
| E-2 | "What the Ninth Amendment says, and what courts have done with it" | Text, history and current treatment; competing views | [03](03-historical-research-memorandum.md) |
| E-3 | "Reliance: why agencies must consider it and Congress need not" | The APA asymmetry | [06](06-legislative-due-process-framework.md) |
| E-4 | "Human time: measuring what money misses" | T-measures; dignity rules | [07](07-human-reliance-and-human-time-framework.md) |
| E-5 | "The hemp change: what happened, what the evidence says on both sides" | Timeline, health evidence, economic projections, lawsuits | [12](12-hemp-case-study.md) |
| E-6 | "Majority authorization: what it would mean and what it would not" | Self-imposed rule; rights do not depend on it | [08](08-majority-public-authorization-standard.md), [10](10-individual-and-minority-rights-safeguards.md) |

## 3. Interactive illustrations

### I-1 Legislative vs. individualized action sorter

- **Interaction:** the reader picks scenarios (a license revoked; a tax rate raised for everyone; a product banned nationwide; a permit denied) and sorts them; feedback explains which receive a hearing and why, citing *Londoner* and *Bi-Metallic*.
- **Accuracy check:** each scenario's answer reviewed by administrative-law reviewer.

### I-2 Threshold calculator (demonstration only)

- **Inputs:** a population P (default: the published official estimate, with its vintage) and an uncertainty margin.
- **Outputs:** S_min = floor(P ÷ 2) + 1; conservative S_min from P_upper; comparison to reference numbers (recent presidential turnout).
- **Must show:** "This is a demonstration of arithmetic. No authorization is open. Reaching this number would not create legal rights or authority."
- **Must not:** accept, store or transmit any personal data; display a progress bar toward a live goal.

### I-3 Human time timeline

- **Interaction:** a slider for age at the time of a legal change and an estimated recovery time; the chart shows the share of remaining working years consumed (T6).
- **Must show:** illustrative values, with sources for recovery-time ranges; no individual valuation.
- **Must not:** convert years to dollars.

### I-4 Reliance strength checklist

- **Interaction:** the reader answers the [07](07-human-reliance-and-human-time-framework.md) A2 questions for a chosen example; the result is a qualitative "stronger" or "weaker" reliance profile with the legal caveat that reliance is generally not legally protected against Congress.

### I-5 Hemp timeline

- Interactive version of [12](12-hemp-case-study.md) §1, with each event's verification status displayed.

## 4. Implementation notes for later approval

- Static pages only; no API routes, forms, analytics events tied to content choices, or third-party embeds.
- Charts must follow the project's accessible chart conventions and work in light and dark modes.
- Each page lists its claim IDs and last verification date.
- Pages would not be added to the docket, sitemap or llms indexes until publication is approved.
