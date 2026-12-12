# 53 — Accessibility and Public Communication Review

**Project:** IACR (issue #56) · **Reviewed:** 2026-12-01

## 1. Public page review (`/cases/international-accountability-constitutional-rights`)

| Check | Result |
| --- | --- |
| Classified as research, not a lawsuit | Pass. The page states "Independent legal research — no lawsuit has been filed or authorized." |
| Not described as an active mass tort | Pass. The page says it is not a mass tort, class action or pre-litigation case. |
| No intake, petition, sign-up, donation or upload | Pass. No form, no API call, no declaration route (also enforced by an automated test). |
| No named accusations | Pass. Only public institutions, statutes, court cases and public court proceedings are named. |
| Counsel review status shown | Pass ("Independent counsel review: pending") |
| Distinguishes verified, reported and unresolved | Pass (status labels) |
| Independence from the campaign stated | Pass |
| Semantic structure | One `h1`; `section` elements with `aria-labelledby` headings; lists and tables with header cells |
| Color contrast | Uses the site's existing Tailwind palette (dark text on light backgrounds). Status labels pair color with text, so meaning does not rely on color. |
| Links | Descriptive link text. External links open in the same tab. |
| Mobile | Single-column responsive layout; tables scroll horizontally within a container |
| Reading level | Plain-language summary first, with technical detail below |
| Language access | English only (gap). Translation recommended before any public outreach. |

Automated checks performed: production build; a unit test asserting no `<form>`, `fetch(` or `/declaration` in the page, plus the presence of the non-litigation disclaimer. **A manual screen-reader test was not performed** in this environment.

## 2. Communication rules

1. Say "research project," never "lawsuit," "case filed," "class action" or "mass tort" for this project.
2. Never say UFA has found anyone guilty.
3. Use "alleged," "reported" or "unverified" exactly as the registers classify facts.
4. Do not present public opinion as a legal determination.
5. Do not describe UFA as a nonprofit or tax-exempt until verified (LD-26).
6. Do not describe the Ninth Amendment as a recognized source of enforceable rights.
7. Translate key pages, and make them accessible at WCAG 2.2 AA, before any participation mechanism opens.
