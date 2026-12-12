// Regenerates the RLDP register documents (04, 17, 18, 19) from the JSON registers.
// Usage: node scripts/generate-rldp-registers.mjs
// The JSON files under registers/ are the source of truth; edit them, then rerun.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'docs/investigations/retained-rights-legislative-due-process');
const reg = (name) => JSON.parse(readFileSync(join(dir, 'registers', name), 'utf8'));
const cell = (v) => String(v).replace(/\|/g, '\\|');
const header = (nn, title, status) =>
  `# ${nn} — ${title}\n\n**Project:** RLDP initiative · **Status:** ${status} · **Last verified:** 2026-12-12\n\n`;

// 04 — Judicial precedent register
{
  const { cases } = reg('cases.json');
  const label = { supports: 'Supports', undermines: 'Undermines', mixed: 'Mixed', context: 'Context' };
  let out = header('04', 'Judicial Precedent Register', 'HOLD — draft, counsel review pending');
  out += 'All entries are **R** (recalled). Holdings, quotations and subsequent history must be verified before reliance. This file is generated from [registers/cases.json](registers/cases.json) by `scripts/generate-rldp-registers.mjs`. Edit the JSON, then regenerate.\n\n';
  out += '**Required cases** (directive §8) are CASE-01 to CASE-19. CASE-20 to CASE-50 are subsequent and related federal and state decisions. Adverse authority is not omitted. The analysis of adverse authority is in [05](05-adverse-authority-and-counterargument-register.md).\n\n';
  out += '## Summary\n\n| ID | Case | Citation | Effect on research argument |\n| --- | --- | --- | --- |\n';
  for (const c of cases) out += `| ${c.id} | [${c.name}](${c.url}) | ${c.cite} | ${label[c.effect]} |\n`;
  const counts = cases.reduce((a, c) => ((a[c.effect] = (a[c.effect] || 0) + 1), a), {});
  out += `\nTotals: ${Object.entries(counts).map(([k, v]) => `${label[k]} ${v}`).join(' · ')}.\n`;
  out += '\n## Why courts separate legislative from individualized action\n\nCASE-01 (*Londoner*) and CASE-02 (*Bi-Metallic*) together set the line. A hearing is due when government decides facts about particular people on individual grounds. It is not due when a rule applies to many people on general grounds; there, protection comes from the political process. CASE-21 (*Atkins*) restates it: "the legislative process provides all the process that is due." CASE-41 (*Marshall Field*) adds that courts will not examine how Congress produced an enrolled bill. The reasons, and the initiative\'s response, are in [02 §5](02-constitutional-research-memorandum.md).\n\n## Case entries\n';
  const fields = [['facts', 'Facts'], ['question', 'Legal question'], ['holding', 'Holding'], ['reasoning', 'Majority reasoning'], ['separate_opinions', 'Concurrences and dissents'], ['status', 'Current precedential status'], ['treatment', 'Subsequent treatment'], ['applicability', 'Potential applicability'], ['limitations', 'Limitations'], ['counterarguments', 'Counterarguments']];
  for (const c of cases) {
    out += `\n### ${c.id} — ${c.name}, ${c.cite}\n\n**Effect:** ${label[c.effect]} · **Verification:** ${c.verification}${c.required ? ' · **Required by directive**' : ''}\n\n| Element | Entry |\n| --- | --- |\n`;
    for (const [k, l] of fields) out += `| ${l} | ${cell(c[k])} |\n`;
  }
  writeFileSync(join(dir, '04-judicial-precedent-register.md'), out);
}

// 17 — Evidence and claim register
{
  const { claims } = reg('claims.json');
  const { sources } = reg('sources.json');
  let out = header('17', 'Evidence and Claim Register', 'HOLD — every material claim listed with authority and verification status');
  out += 'Generated from [registers/claims.json](registers/claims.json) and [registers/sources.json](registers/sources.json). Authorities are CASE identifiers ([04](04-judicial-precedent-register.md)) or SRC identifiers (below).\n\n';
  out += '## Claim standard\n\n1. **No public use below V1.** A claim may appear in public material only after its primary source is read (V1) and the check is logged.\n2. **Classification is mandatory.** Every claim carries one classification. Reported facts and disputed allegations are never restated as verified facts.\n3. **Projected is not confirmed.** Economic projections are labeled as projections until outcomes are measured.\n4. **No accusations.** No claim may state or imply that a named person or organization acted unlawfully or improperly without evidence reviewed by counsel.\n\n';
  const byClass = claims.reduce((a, c) => ((a[c.classification] = (a[c.classification] || 0) + 1), a), {});
  const byVer = claims.reduce((a, c) => ((a[c.verification] = (a[c.verification] || 0) + 1), a), {});
  out += `**Totals:** ${claims.length} claims. By classification: ${Object.entries(byClass).map(([k, v]) => `${k} ${v}`).join(', ')}. By verification: ${Object.entries(byVer).map(([k, v]) => `${k} ${v}`).join(', ')}.\n\n`;
  out += '## Claims\n\n| ID | Claim | Classification | Verification | Authorities | Primary doc | Notes |\n| --- | --- | --- | --- | --- | --- | --- |\n';
  for (const c of claims) out += `| ${c.id} | ${cell(c.text)} | ${c.classification} | ${c.verification} | ${c.authorities.join(', ')} | ${c.doc} | ${cell(c.notes)} |\n`;
  out += '\n## Source register\n\n| ID | Source | Type | Verification | Checked | Notes |\n| --- | --- | --- | --- | --- | --- |\n';
  for (const s of sources) out += `| ${s.id} | [${cell(s.title)}](${s.url}) | ${s.type} | ${s.verification} | ${s.checked_on} | ${cell(s.notes)} |\n`;
  writeFileSync(join(dir, '17-evidence-and-claim-register.md'), out);
}

// 18 — Decision register
{
  const { decisions } = reg('decisions.json');
  let out = header('18', 'Decision Register', 'HOLD — decisions for UFA leadership; campaign decisions transferred');
  out += 'Generated from [registers/decisions.json](registers/decisions.json). **Open** decisions need an answer before the stage listed under "Blocks." **Requires separate approval** marks actions that are prohibited until expressly approved. **Transferred-to-campaign** decisions belong to the Cordova 2028 repository.\n\n';
  out += '| ID | Decision | Owner | Status | Recommendation | Doc | Blocks |\n| --- | --- | --- | --- | --- | --- | --- |\n';
  for (const d of decisions) out += `| ${d.id} | ${cell(d.title)} | ${d.owner} | ${d.status} | ${cell(d.recommendation)} | ${d.doc} | ${d.blocks} |\n`;
  out += '\n## DEC-01 in detail: independent adoption\n\nThis research began as a Cordova 2028 directive. UFA\'s independence framework ([IACR 03](../international-accountability-constitutional-rights/03-institutional-independence-framework.md)) requires UFA to decide its own research agenda and to refuse campaign requests to start, stop, soften or sharpen findings (CLM-37). On 2026-12-12 the candidate recommended separating the work: campaign governance (the majority authorization standard, population denominator, participation architecture, proposed legislation and activation checklist) moved to the private campaign repository, and the independent research stays here pending UFA\'s own decision.\n\nUFA leadership now decides, and records in [23](23-ufa-independent-adoption-record.md), whether to adopt, modify or decline this research. A campaign recommendation is not a reason to adopt. Decisions marked **transferred-to-campaign** remain listed only so their identifiers resolve; UFA does not decide them.\n';
  writeFileSync(join(dir, '18-decision-register.md'), out);
}

// 19 — Risk register
{
  const { risks } = reg('risks.json');
  let out = header('19', 'Risk Register', 'HOLD — reviewed at each stage gate');
  out += 'Generated from [registers/risks.json](registers/risks.json). Standing review question: **If we are wrong, who will suffer, how will we know, and how quickly can we correct it?**\n\n';
  out += '| ID | Risk | Likelihood | Severity | Mitigation | Doc | Owner |\n| --- | --- | --- | --- | --- | --- | --- |\n';
  for (const r of risks) out += `| ${r.id} | ${cell(r.title)} | ${r.likelihood} | ${r.severity} | ${cell(r.mitigation)} | ${r.doc} | ${r.owner} |\n`;
  writeFileSync(join(dir, '19-risk-register.md'), out);
}

console.log('RLDP register documents regenerated.');
