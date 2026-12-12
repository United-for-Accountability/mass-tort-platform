# 18 — Decision Register

**Project:** RLDP initiative · **Status:** HOLD — decisions requiring candidate or UFA leadership approval · **Last verified:** 2026-12-12

Generated from [registers/decisions.json](registers/decisions.json). **Open** decisions need an answer before the stage listed under "Blocks." **Requires separate approval** marks actions that are prohibited until expressly approved.

| ID | Decision | Owner | Status | Recommendation | Doc | Blocks |
| --- | --- | --- | --- | --- | --- | --- |
| DEC-01 | Institutional placement and independence: whether UFA leadership independently adopts this scope, or the materials move to the Cordova 2028 repository | candidate-and-ufa-leadership | open | UFA’s framework requires refusal of campaign-requested research (CLM-37). Either UFA leadership adopts the scope on the record with independent review, or the campaign holds these materials. Do not merge until decided. | 01 | merge |
| DEC-02 | Final population denominator definition, including citizenship, territories, incarcerated and institutionalized people | candidate | open | All adult residents of the 50 states, DC and the territories; secondary counts reported for context only. | 09 | stage-D |
| DEC-03 | Uncertainty margin and conservative certification rule; any proposed exception or modification to the threshold | candidate | open | Certify only if verified count net of audited invalid rate meets floor(P_upper / 2) + 1. Never lower the threshold. | 08 | stage-D |
| DEC-04 | Relationship between this standard and the IACR PSCLRI review trigger | candidate-and-ufa-leadership | open | Separate purposes; one shared denominator and verification design. | 08 | stage-D |
| DEC-05 | Length of authorization periods and re-verification rules | candidate | open | Fixed period (e.g., 12 months) with expiry; renewal requires fresh authorization. | 09 | stage-D |
| DEC-06 | Material-change rule and triggers for renewed authorization; legislative-framework triggers | candidate | open | Changes to the right, action, remedy or request are presumed material. | 08 | stage-D |
| DEC-07 | Whether held research should be kept in a private repository rather than this public repository | candidate-and-ufa-leadership | open | Consider moving held drafts to a private repository; pushing this branch makes them publicly readable. | 01 | none |
| DEC-08 | Adoption of the legislative outline as a campaign position | candidate | requires-separate-approval | Do not adopt before independent review. | 14 | publication |
| DEC-09 | Drafting or presenting any constitutional amendment | candidate | requires-separate-approval | Not recommended at this stage. | 15 | publication |
| DEC-10 | Engaging independent reviewers, contacting external parties or incurring expenses | candidate | requires-separate-approval | Approve reviewer roles and budget first. | 16 | stage-B |
| DEC-11 | Publishing any public education page or interactive illustration | candidate | requires-separate-approval | Only after independent review and claim verification to V1. | 20 | stage-B |
| DEC-12 | Building any collection form, database migration, identity-verification integration or public enrollment | candidate | requires-separate-approval | Do not build or integrate with existing forms. | 11 | stage-D |
| DEC-13 | Review of existing FTCA and People’s Last Resort declaration forms against this privacy standard | ufa-leadership | open | Separate review; outside this initiative’s scope; no changes made here. | 11 | none |
| DEC-14 | Locate and reconcile the hemp creator-credit article | candidate | open | Provide its location; reconcile before either is published. | 12 | publication |
| DEC-15 | Approval of foundational statements for public use | candidate | open | Use only with ladder labels from [02]. | 02 | publication |
| DEC-16 | Whether non-citizen residents may participate in, and be counted toward, a campaign-run authorization | candidate | open | Keep in denominator; obtain campaign-finance counsel advice on participation. | 09 | stage-D |
| DEC-17 | Filing litigation or making referrals | candidate | requires-separate-approval | Not authorized; no litigation recommended on current precedent. | 05 | stage-E |
| DEC-18 | Priority order for comparative sector research | candidate | open | Hemp, agriculture, licensing, energy, AI. | 13 | none |
| DEC-19 | Merging, deploying or activating any stage beyond research | candidate | requires-separate-approval | Maintain HOLD. | 22 | merge |

## DEC-01 in detail: institutional placement

The directive places this work under Cordova 2028, United for Accountability, and overarching research. UFA's published independence framework ([IACR 03](../international-accountability-constitutional-rights/03-institutional-independence-framework.md)) says research direction is fixed by UFA, that any campaign request to start, stop, soften or sharpen a finding is logged, disclosed and refused, and that UFA must be able to scrutinize any administration, including a Cordova administration (CLM-37). It also flags campaign-finance and tax-status risk if UFA resources serve campaign requests (RSK-08).

This branch therefore records the directive as an **outside request**, adds no UFA public page, and keeps HOLD status. Options:

1. **UFA adopts the scope independently.** UFA leadership, not the campaign, approves the research agenda on the record, with independent review and the equal-standards rule. The Majority Public Authorization Standard is then a UFA governance proposal that the campaign may cite as an outside document.
2. **The campaign holds the materials.** Move them to the Cordova 2028 repository (not accessible in this session), and close this pull request.
3. **Split.** UFA keeps the neutral legal research (02 to 07, 12, 13, 15); the campaign holds the campaign-governance standard (08 to 11, 14, 20, 22).

Recommendation: option 1 or 3, decided with campaign-finance counsel, before any merge.
