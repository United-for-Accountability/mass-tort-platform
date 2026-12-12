# 09 — Population Denominator Methodology

**Project:** RLDP initiative · **Status:** HOLD — final definition requires candidate approval (DEC-02) · **Last verified:** 2026-12-12
Population figures are **R** and approximate. Current official tables must be retrieved and their vintage recorded before any use (UQ-P1).

## 1. Directive default

For a nationwide initiative, the proposed denominator is the **entire adult United States resident population**: not registered voters, participating voters, petition respondents or campaign supporters. Eligible voters or registered voters must **not** be substituted silently.

## 2. Inclusion decisions for the candidate

| Population | Default under directive | Approximate size (R) | Research notes | Recommendation |
| --- | --- | --- | --- | --- |
| Adults 18 and older | Included | ~258.3 million at the 2020 Census (SRC-074); higher now | Census Population Estimates Program (SRC-045) | Include |
| Citizenship | "Resident" includes non-citizens (lawful permanent residents, other lawful statuses, undocumented residents) | Non-citizen adults roughly 20 million (R) | Verifying non-citizen residents is harder; participation by foreign nationals in a **campaign** initiative raises federal election-law questions (CLM-39, SRC-049) | Include in P as directed; obtain counsel advice on participation and on whether only citizens may count toward S (DEC-02, DEC-16) |
| Residents of the District of Columbia | Included (residents of the United States) | ~0.55 million adults (R) | Same Census source | Include |
| Residents of the territories (Puerto Rico, Guam, U.S. Virgin Islands, Northern Mariana Islands, American Samoa) | Not settled by the directive | ~2.9 million adults (R) | Census PEP covers Puerto Rico; island areas rely on decennial census | **Include.** Consistent with UFA's territorial equality work and IACR's recommendation ([IACR 25](../international-accountability-constitutional-rights/25-majority-threshold-and-denominator.md)) |
| Institutionalized populations (nursing homes, psychiatric facilities) | Included as residents | Several million (R) | Group-quarters estimates | Include; build assisted participation |
| Incarcerated people | Included as residents | ~1.8 million in prisons and jails (R, SRC-047) | Correctional facilities control communication | Include in P; design confidential participation through counsel-approved channels; never count them as non-supporters by default |
| Adults without internet access | Included | Tens of millions lack home broadband (R) | — | Include; offline channels required ([11](11-privacy-and-security-architecture.md)) |
| Adults experiencing homelessness | Included | ~0.77 million on one night in January 2024 (R, SRC-048) | Point-in-time counts undercount | Include; partner-assisted verification without fixed address |
| Adults with disabilities | Included | ~1 in 4 adults (CDC, R) | — | Include; WCAG 2.2 AA and assisted channels |
| Overseas U.S. citizens | Not residents | ~3–4 million adults (R) | Not in resident estimates | Exclude from P as directed; note separately |
| Other frequently excluded groups (limited-English speakers, rural residents, people without ID) | Included | — | — | Include; multilingual and ID-alternative verification |

**Key principle:** every group in P must have a realistic way to participate. Otherwise the denominator counts them as people who did not authorize, which is the same as counting them as "no." Excluding people from participation while keeping them in P is unfair. Removing them from P would make the threshold easier to reach. Neither is acceptable. The design answer is accessible participation ([11](11-privacy-and-security-architecture.md) §6).

## 3. Fixing the denominator

1. **Source:** U.S. Census Bureau Population Estimates Program, resident population 18+, by state, plus Puerto Rico and the most recent island-area counts (SRC-045).
2. **Vintage:** the most recent official vintage available on the day the authorization period opens. Record the vintage and table identifiers.
3. **Fixed for the period:** P does not change during an authorization period, even if a new vintage is released. (Alternative for decision: use the larger of the opening and closing estimates.)
4. **Uncertainty:** use P_upper ([08](08-majority-public-authorization-standard.md) §3). If the Census Bureau publishes no interval for the total, apply a documented fixed margin (proposed +1 percent).
5. **Publication:** publish P, P_upper, source, vintage, inclusions and the S_min derived from them before the period opens.
6. **Independent check:** an independent demographer confirms the calculation ([16](16-independent-review-plan.md)).

## 4. Changes in the population during an authorization period

| Event | Treatment |
| --- | --- |
| Person turns 18 during the period | May participate if eligible on the date of participation; P stays fixed (conservative, because P is not reduced) |
| Participant dies | Remains counted if verified while living, unless the period exceeds a set length (DEC-05); then re-verification sample |
| Participant moves abroad | Remains counted if a resident when participating |
| Participant withdraws | Removed from S immediately |
| Authorization expires | S resets to zero for any new period |

## 5. Reporting alongside P

For transparency, publish the verified count against secondary denominators too: adult citizens (ACS CVAP, SRC-046) and estimated eligible voters. These are context only and never substitute for P.

## 6. Open items

- UQ-P1: retrieve current PEP vintage and territorial counts.
- UQ-P2: confirm whether the Census Bureau publishes uncertainty ranges for national resident estimates.
- UQ-P3: counsel advice on non-citizen participation in a campaign-run initiative (CLM-39).
