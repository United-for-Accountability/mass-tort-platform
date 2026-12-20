import Head from 'next/head';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

// HOLD: release requires FIIIVI-D-012 and FIIIVI-D-015. While held, the page is noindex and is
// not listed on /cases. Set RELEASED to true only after explicit release authorization.
export const RELEASED = false;

const title = 'Federal Institutional Integrity and Independent Voice';
const url = 'https://www.unitedforaccountability.org/cases/federal-institutional-integrity-independent-voice';
const description =
  'A proposed permanent institutional accountability program: research and public education on whether credible evidence of harm, including scientific, statistical and economic findings, can reach the federal leaders responsible for acting on it. No lawsuit has been filed, no public intake, case registry or operational program is open, and nothing here creates a cause of action or entitlement.';

export const protections = [
  ['Freedom from compelled personal praise of elected officials', 'Define compelled personal praise as a prohibited personnel practice, while preserving the duty to carry out and accurately communicate official policy.'],
  ['Freedom from improper political loyalty requirements', 'No loyalty pledges or tests of personal allegiance in career hiring and retention. Willingness to carry out lawful policy faithfully may still be assessed.'],
  ['Protected evidence-based professional disagreement', 'Documented dissent channels in every agency, with a duty to respond, modeled on the State Department Dissent Channel (in place since 1971).'],
  ['Independent publication of scientific, statistical and economic findings', 'Codify release-schedule integrity and pre-release limits, and publish methods and significant dissenting technical views.'],
  ['Protection against improper suppression or manipulation of evidence', 'Preserve drafts of scientific and statistical products and document the reason for every change made by a non-technical official.'],
  ['Protection against retaliation for lawful disclosures and professional objections', 'Close coverage gaps, set adjudication timelines, and protect objections made through designated channels.'],
  ['Merit-based employment and advancement where legally applicable', 'Statutory limits on which positions may lose adverse-action protections, excluding scientific, statistical, audit and oversight roles.'],
  ['Protected lawful communication with congressional oversight bodies', 'Clear procedures for factual, non-privileged technical briefings to committees of jurisdiction, building on 5 U.S.C. § 7211.'],
  ['Independent review of retaliation complaints', 'A court backstop if the Merit Systems Protection Board lacks a quorum for 120 days, plus published caseload and timeliness data.'],
  ['Documented escalation of credible evidence of human harm', 'A protected ten-stage pathway from identification through independent assessment, leadership notification, response and follow-up.'],
  ['Appropriate public accountability when significant findings are disregarded', 'A periodic, de-identified public summary of harm notifications, responses and explanations, screened for privacy and classification.'],
  ['Due process for all individuals involved', 'Notice and a chance to respond before any adverse finding is published, and no naming of individuals without an official or adjudicated finding.'],
];

export const categories = [
  ['Career civil servants', 'Merit principles, prohibited-personnel-practice protections, adverse-action appeals and whistleblower statutes.'],
  ['Career employees in Schedule Policy/Career', 'Remain non-partisan career staff with whistleblower protections, but without adverse-action appeals since March 2026. Legality is in litigation.'],
  ['Political appointees', 'Serve at the pleasure of the appointing authority and are expected to advocate administration policy. Removal alone is not retaliation.'],
  ['Members of independent agencies', 'After Trump v. Slaughter (June 29, 2026), most statutory removal limits for officials exercising executive power are unenforceable; the Federal Reserve was reserved.'],
  ['Inspectors general', 'The President may remove them after 30 days’ notice to Congress with reasons. A 2025 court found that notice was likely not given but did not reinstate the inspectors general.'],
  ['Military personnel', 'The Military Whistleblower Protection Act and inspector general channels, within civilian control and the chain of command.'],
  ['Intelligence community personnel', 'Separate protected channels to the Intelligence Community Inspector General and intelligence committees. Classified information moves only through authorized channels.'],
  ['FBI employees and contractors', 'Separate statutory systems with different adjudication routes.'],
];

const questions = [
  'Can employees communicate unfavorable findings?',
  'Do appointment, promotion, compensation or removal structures create incentives for personal loyalty?',
  'Do institutional communications distinguish factual reporting from political messaging?',
  'Does leadership receive accurate information about human suffering?',
  'Are professional disagreements documented?',
  'Can unfavorable evidence be independently reviewed?',
  'Are retaliation protections effective and accessible?',
  'Can the institution correct its own failures?',
  'Do financial, political or reputational incentives interfere with public responsibilities?',
  'Would the proposed safeguards function equally under different administrations?',
];

const sources = [
  ['10 U.S.C. § 1034: military whistleblower protections', 'https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title10-section1034&num=0&edition=prelim'],
  ['10 U.S.C. § 1552: military records correction', 'https://uscode.house.gov/us/usc/t10/s1552/'],
  ['41 U.S.C. § 4712: contractor whistleblower protections', 'https://uscode.house.gov/us/usc/119-154/t41/s4712/'],
  ['10 U.S.C. § 4701: defense contractor whistleblower protections', 'https://uscode.house.gov/us/usc/119-134/t10/s4701/'],
  ['NARA: federal employee recordkeeping', 'https://www.archives.gov/records-mgmt/transition/records-management-guidance-federal-employees'],
  ['5 U.S.C. § 3331: oath of office', 'https://www.law.cornell.edu/uscode/text/5/3331'],
  ['5 U.S.C. § 2302: prohibited personnel practices', 'https://www.law.cornell.edu/uscode/text/5/2302'],
  ['5 U.S.C. § 7211: employees’ right to petition Congress', 'https://www.law.cornell.edu/uscode/text/5/7211'],
  ['Garcetti v. Ceballos, 547 U.S. 410 (2006)', 'https://supreme.justia.com/cases/federal/us/547/410/'],
  ['Trump v. Slaughter (June 29, 2026)', 'https://supreme.justia.com/cases/federal/us/609/25-332/'],
  ['CRS, Schedule Policy/Career: 2026 Final Rule, Legal Challenges, and Issues for Lawmakers', 'https://www.congress.gov/crs-product/LSB11412'],
  ['5 CFR part 1321: responsibilities of recognized statistical agencies', 'https://www.law.cornell.edu/cfr/text/5/part-1321'],
  ['State Department Dissent Channel, 2 FAM 070', 'https://fam.state.gov/fam/02fam/02fam0070.html'],
  ['NASA OIG investigative summary on climate science communications (2008)', 'https://oig.nasa.gov/office-of-inspector-general-oig/oi-2008-3/'],
  ['Office of Special Counsel Hatch Act report (November 9, 2021)', 'https://osc.gov/news/2021-11-09/osc-issues-hatch-act-report-documenting-violations-by-13-senior-trump-administration-officials-including-at-the-2020-republican-national-convention/'],
  ['Office of Special Counsel Hatch Act enforcement decisions (September 5, 2024)', 'https://osc.gov/news/2024-09-05/osc-announces-hatch-act-enforcement-decisions/'],
];

function Section({ id, title: heading, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mb-10">
      <h2 id={`${id}-h`} className="text-2xl font-bold text-blue-900 mb-3">
        {heading}
      </h2>
      {children}
    </section>
  );
}

export default function FederalInstitutionalIntegrity() {
  return (
    <>
      <Head>
        <title>{title + ' | United for Accountability'}</title>
        <meta name="description" content={description} />
        {RELEASED ? null : <meta name="robots" content="noindex, nofollow" />}
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
      </Head>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-gray-800">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">
          Proposed permanent institutional accountability program
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mt-2 mb-4">{title}</h1>
        <div role="note" className="border-l-4 border-amber-500 bg-amber-50 p-4 mb-8">
          <p className="font-semibold">Discussion draft. No lawsuit has been filed, no public intake, case registry or operational program is open, and nothing here creates a cause of action or entitlement. Nothing has been decided.</p>
          <p className="mt-2">
            Every protection below is a proposal. None is law. Independent and legal review have not been completed, and
            no reviewer has endorsed the program. This is not legal advice. Do not send classified information,
            personal health information or identifying details about other people. No public intake is open.
          </p>
        </div>
        <blockquote className="border-l-4 border-blue-800 bg-blue-50 p-5 mb-8">
          <p className="text-xl font-bold text-blue-900">“I would want to know if I am harming someone.”</p>
          <footer className="mt-2 text-sm">— Vincent Cordova</footer>
        </blockquote>

        <Section id="purpose" title="Why this program exists">
          <p>
            Federal agencies hold the evidence a president needs to see whether policies are working. When the people
            who hold that evidence believe that unfavorable findings will cost them their careers, less accurate
            information reaches leadership, and harm can continue without anyone in charge seeing it.
          </p>
          <p className="mt-3">
            This program studies institutional structures, not the private motives of officials. Its purpose is
            institutional correction, not revenge, political retaliation or punishment for lawful disagreement. The
            same questions apply to every administration and every party, including a future Cordova administration.
            Voluntary praise of a president is not, by itself, evidence of coercion.
          </p>
        </Section>

        <Section id="principle" title="Constitutional Loyalty and Institutional Honesty Principle (proposed)">
          <ol className="list-decimal pl-6 space-y-2">
            <li>Federal institutions exist to fulfill their constitutional and statutory responsibilities to the people of the United States.</li>
            <li>Personal loyalty to an elected official shall not replace professional integrity, factual accuracy, lawful accountability or the protection of human life.</li>
            <li>No president should be insulated from credible evidence demonstrating that the policies of their administration are producing harmful outcomes.</li>
            <li>Respect for public office must never require the suppression of truth.</li>
            <li>Every federal institution must have a lawful and protected pathway for communicating credible evidence of human harm to the leadership responsible for addressing it.</li>
          </ol>
        </Section>

        <Section id="protections" title="Twelve proposed protections">
          <ol className="space-y-3">
            {protections.map(([name, text], i) => (
              <li key={name} className="flex gap-3 rounded border border-blue-100 bg-blue-50 p-4">
                <span className="flex-none font-bold text-blue-900">P{i + 1}</span>
                <span>
                  <span className="font-semibold">{name}.</span> {text}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="categories" title="Not every federal worker has the same protections">
          <div className="overflow-x-auto">
            <table className="w-full text-left border border-gray-200">
              <caption className="text-left font-semibold mb-2">How current law treats each category (as of December 10, 2026)</caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="p-3">Category</th>
                  <th scope="col" className="p-3">Current position</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(([name, text]) => (
                  <tr key={name} className="border-t border-gray-200 align-top">
                    <th scope="row" className="p-3 font-semibold">{name}</th>
                    <td className="p-3">{text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="restoration" title="Public service restoration across personnel categories (proposed)">
          <p>
            Public service includes civilian workers, military personnel and veterans, federal contractor and subcontractor
            employees, eligible grant-funded workers, intelligence personnel and independent oversight officials. The
            proposed retrospective research begins January 1, 2013 and continues through 2029 and onward, including any
            future Cordova administration.
          </p>
          <p className="mt-3">
            The proposed Universal Public Service Integrity and Restoration Principle recognizes equal human value and
            accountability without assuming identical legal remedies. Study military record correction, contractor employment
            relief and civilian personnel remedies through their distinct lawful channels. No public or private institution
            should use outsourcing or employment classifications to evade accountability.
          </p>
          <p className="mt-3">
            Investigate evidence of wrongful retaliation, its effects on families and children, any resulting public harm
            and possible financial conflicts, without presuming guilt or motivation. Restoration would be voluntary and
            subject to independent findings, applicable legal authority and due process. This program provides research and
            public education only, not legal determinations or guarantees of relief.
          </p>
          <p className="mt-3">
            Current and former workers should preserve only personal records and copies they are authorized to retain, use
            appropriate lawful reporting channels and meet existing filing deadlines. Do not remove protected government
            records or send sensitive information to this program. No public intake is open.
          </p>
        </Section>

        <Section id="restoration-principles" title="Proposed restoration principles (pending formal adoption)">
          <p>
            The companion Cordova 2028 research record adds two proposed principles for discussion. Neither is adopted,
            enacted or enforceable, and this program does not apply them to any person or case:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-3">
            <li>
              <strong>Universal Public Service Integrity and Restoration Principle (proposed).</strong> Anyone entrusted
              with performing, supporting, overseeing or protecting a public function should have meaningful protection
              against wrongful retaliation for lawful reporting, protecting life, upholding constitutional
              responsibilities or identifying preventable harm. Outsourcing, privatization or employment classification
              should not be used to evade accountability. Equal human value does not mean identical statutory remedies.
            </li>
            <li>
              <strong>Human Life, Family and Future Protection Principle (proposed).</strong> Public servants have
              families, responsibilities and futures beyond employment. Credible evidence of wrongful harm or financial
              conflicts should be investigated without presuming motive or guilt, with lawful restoration and prevention
              applied equally across administrations, including a future Cordova administration.
            </li>
          </ul>
          <p className="mt-3">
            The exact proposed wording, legal authority matrix, source limits and decision status are maintained only in
            the canonical campaign research record so the two repositories do not drift.
          </p>
        </Section>

        <Section id="expanded-coverage" title="Expanded fair-consideration coverage (research only)">
          <p>
            The December 20 reconciliation with the canonical campaign record expands consideration to people who
            experienced alleged retaliation tied to protecting the public in federal public service or federally
            supported activities, including where there is no direct employment relationship. This is a research and
            education summary, not campaign advocacy, a legal conclusion or a determination of eligibility.
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-3">
            <li>Current and former federal civilian employees, including temporary, seasonal, probationary, part-time and other noncareer personnel, interns and fellows.</li>
            <li>Active-duty military personnel, veterans, reservists and National Guard members, with duty status, jurisdiction and service rules distinguished.</li>
            <li>Intelligence, national security, inspectors general, independent oversight and other sensitive functions.</li>
            <li>Contractors, subcontractors, their employees, consultants and other people performing federally supported work.</li>
            <li>Researchers, scientists, healthcare professionals, grant-funded workers, nonprofits and other partner institutions.</li>
            <li>State, local, tribal and territorial personnel within a relevant federal nexus, respecting sovereignty, jurisdiction and governmental autonomy.</li>
            <li>Members of the public or others without a government job who attempted to report or prevent public harm connected to federal activities.</li>
            <li>People pressured into silence, refusing to participate in wrongdoing or an unlawful order, or facing retaliation before a formal complaint.</li>
            <li>People who retired, changed careers, became disabled, do not wish to return or died before resolution, and their families and eligible surviving dependents.</li>
          </ul>
          <p className="mt-3">
            Employment classification, formal whistleblower designation, contractual relationship, funding source,
            political affiliation and rank do not by themselves disqualify a person from consideration. Broad
            consideration does not create a cause of action, legal claim, automatic eligibility, entitlement,
            compensation, survivor benefit or operational program. Existing laws and remedies differ by category,
            and many gaps require legislation, appropriations, counsel review and respect for federalism and tribal
            sovereignty. Ordinary disagreement, lawful discipline, contract nonrenewal, clearance decisions or other
            adverse events do not establish retaliation by themselves.
          </p>
        </Section>

        <Section id="boundaries" title="Research and education only — no operational program">
          <ul className="list-disc pl-6 space-y-2">
            <li>No public intake, complaint form, case registry, benefit program, legal representation or case determination is open or offered here.</li>
            <li>United for Accountability does not duplicate the canonical legal research, authority matrix, restoration financial model or decision register held with the Cordova 2028 initiative.</li>
            <li>No reviewer has been contacted or has endorsed this program; no outreach, spending, filing or activation is authorized.</li>
            <li>While both records are held, this page does not link to the held Cordova 2028 initiative or its draft publication materials.</li>
            <li>Do not send classified, privileged, medical, third-party personal or protected government records to United for Accountability.</li>
          </ul>
        </Section>

        <Section id="standard" title="Questions every investigation will ask">
          <p className="mb-3">
            These ten questions come from the proposed Institutional Independence, Human Harm and Leadership
            Accountability Research Standard. United for Accountability would apply them to institutional
            investigations, domestic and international, where they are relevant.
          </p>
          <ol className="list-decimal pl-6 space-y-1">
            {questions.map(q => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </Section>

        <Section id="limits" title="Limits">
          <ul className="list-disc pl-6 space-y-2">
            <li>The program preserves the President’s lawful authority to set policy, direct the executive branch and remove officials where the Constitution permits.</li>
            <li>It does not authorize anyone to refuse lawful direction because they disagree with a policy.</li>
            <li>After Trump v. Slaughter (2026), new restrictions on removing officials who exercise executive power face serious constitutional risk. The program therefore favors transparency, documentation, reporting duties and protected channels.</li>
            <li>Classified, privileged and personal information moves only through lawful channels.</li>
            <li>Allegations, hypotheses and illustrations are labeled. No individual is named without an official or adjudicated finding.</li>
          </ul>
        </Section>

        <Section id="questions" title="Permanent foundational questions">
          <ol className="list-decimal pl-6 space-y-2">
            <li>If the people responsible for informing a president cannot freely tell that president that a policy is failing, how can the American people expect their government to correct itself?</li>
            <li>Does the institutional structure allow the truth to reach the person with the authority to correct the problem?</li>
            <li>Would these protections remain equally effective if the president being challenged were Vincent Cordova?</li>
          </ol>
        </Section>

        <Section id="sources" title="Sources">
          <ul className="list-disc pl-6 space-y-2">
            {sources.map(([label, href]) => (
              <li key={href}>
                <a className="underline text-blue-800" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            The full research register, legal analysis and source list are maintained with the companion Cordova 2028
            policy initiative. A link will be added when that initiative is released.
          </p>
        </Section>
      </main>
      <Footer />
    </>
  );
}

// HOLD: while RELEASED is false, direct requests to this route must receive the 404 page
// (not merely noindex). Release requires explicit authorization and a fresh build.
export async function getStaticProps() {
  return RELEASED ? { props: {} } : { notFound: true };
}
