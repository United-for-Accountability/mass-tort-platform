# 25 — Majority Threshold and Population Denominator Assessment

**Project:** IACR (issue #56) · **Status:** Draft — final definition is a leadership decision (LD-13) · **Last verified:** 2026-12-01

## 1. The rule

Threshold = verified supporters **> 50% of the defined population** (the denominator).
It is **not** 50% of respondents, of registered participants, or of votes cast.

## 2. Candidate denominators

Population figures are approximate recollections (**R**). Use current Census Bureau Population Estimates Program tables and American Community Survey citizen voting-age population (CVAP) tables at the time of any activation, and record the vintage used (UQ-16).

| Option | Definition | Approximate size (R) | Data source | Pros | Cons |
| --- | --- | --- | --- | --- | --- |
| A. All adult U.S. residents | Persons 18+ residing in the 50 states and DC (decide whether to include territories) | ~258 million at the 2020 Census; higher now | Census Population Estimates | Most inclusive; matches "people" in the Preamble and Ninth Amendment | Includes non-citizens, so verification is harder; politically contested |
| B. Adult U.S. citizens | Citizens 18+ wherever residing | Roughly 235–245 million (CVAP basis, R) | ACS CVAP (residents only; overseas citizens not counted) | Aligns with political membership | Excludes lawful residents; overseas citizens hard to count |
| C. Eligible voters | Citizens 18+ not disenfranchised under state law | Slightly below B (felony disenfranchisement varies by state) | Academic estimates (e.g., US Elections Project, R) | Aligns with electoral legitimacy | State-law variations; excludes disenfranchised people, which raises fairness concerns |
| D. Registered voters | — | — | — | Easy to verify | **Not recommended:** registration is itself a barrier and varies by state |

**Territories:** Puerto Rico, Guam, USVI, CNMI, American Samoa. Excluding about 3.6 million U.S. citizens and nationals (R) would conflict with UFA's existing territorial equality work ([54](54-cross-repository-consistency-register.md)). **Recommendation:** include territories in any option.

## 3. Scale implication

Under any option, the threshold is roughly **120–135 million verified individuals**. For comparison (R), the largest U.S. online petitions have reached low tens of millions of signatures, and 2024 presidential turnout was about 155 million votes. A strict majority-of-population trigger will therefore rarely, if ever, be met. That is why the alternative pathways in [27](27-minority-rights-and-alternative-pathways.md) are essential, not optional.

## 4. Measurement rules

1. Fix the denominator at the opening of the participation window, using the most recent official estimate.
2. Publish the denominator, its source and its vintage.
3. Count only verified, de-duplicated individuals who meet the definition.
4. Report the margin of verification error from audit sampling.
5. Never extrapolate from samples or polls to claim the threshold is met.

## 5. Distinguish from polling

A representative poll can show majority **opinion** but cannot meet a threshold that requires **verified individual support**. Poll results may be reported only as opinion, never as satisfying the trigger.

## 6. Decision required (LD-13)

Leadership must choose A, B or C. Researcher recommendation for counsel review: **Option A with territories included** for the "people" framing, **reporting B and C counts alongside it** for transparency.
