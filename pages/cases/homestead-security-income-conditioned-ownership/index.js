import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

const title = 'Homestead Security: Income-Conditioned Ownership of Paid-Off Homes';
const url = 'https://www.unitedforaccountability.org/cases/homestead-security-income-conditioned-ownership';
const description = 'Independent pre-litigation research into how property tax, insurance, association, utility and repair obligations make remaining in a paid-off home depend on continuing income, and what protections exist before those debts cost a person their home. No lawsuit has been filed.';

const questions = [
  ['The full stack', 'What does it cost each year to remain in a paid-off primary home, counting property tax, insurance, association dues and assessments, utilities and municipal charges, and required repairs? How fast has that total grown compared with retirement income?'],
  ['A ceiling', 'Should the total mandatory cost of remaining in a paid-off primary home be capped as a share of household income, and how would shared public services and infrastructure still be funded?'],
  ['Deferral instead of sale', 'Should unpaid property tax on a primary home owned by someone on a fixed income be deferred and settled from the estate, instead of growing through penalties and interest and ending in a tax sale?'],
  ['Indexing', 'Should retirement income be adjusted using a price measure built from what older households actually pay, including housing, insurance and health care?'],
  ['Who collects', 'Who receives the penalties, interest, lien purchases, servicing fees and auction proceeds when a home is lost over a small debt?'],
  ['Notice and hardship', 'What notice, independent review and hardship protection must exist before any tax, insurance, association or utility debt can cost a person their home?'],
];

const stack = [
  ['Property tax', 'Average single-family bill of $4,427 in 2025, up 3% while average estimated value fell 1.7% (ATTOM).', 'Penalties, interest, tax lien, tax-lien sale or tax foreclosure, depending on state law.'],
  ['Homeowners insurance', 'Retirees spend about 8% of an average $31,390 retirement income on the average premium nationally; about 34% in Florida (Insurify analysis).', 'Non-renewal or lapse; lender force-placed coverage; association insurance requirements.'],
  ['Association dues and assessments', 'Median $135 per month among paying households in 2024; about 3 million households paid more than $500 (Census).', 'Collection costs, liens and, in some states, foreclosure. See the companion HOA docket.'],
  ['Utilities and municipal charges', 'Water, sewer, trash and energy rates set independently of household income.', 'In some jurisdictions unpaid municipal charges may become liens on the property; verify local law.'],
  ['Mandated repairs and upgrades', 'Roofs, code compliance and insurer-required replacements.', 'Code fines, loss of coverage, or claim payouts reduced to depreciated value.'],
];

const sources = [
  ['Tyler v. Hennepin County, 598 U.S. 631 (2023) — Supreme Court opinion', 'https://www.supremecourt.gov/opinions/22pdf/22-166_q861.pdf'],
  ['ATTOM — 2025 property tax analysis (April 9, 2026)', 'https://www.attomdata.com/?p=41204'],
  ['Insurify — retirees and home insurance costs', 'https://insurify.com/homeowners-insurance/insights/retirees-burdened-by-home-insurance-inflation'],
  ['U.S. Census Bureau — condo and HOA fees, 2024 ACS (Sept. 2025)', 'https://www.census.gov/library/stories/2025/09/condo-hoa-fees.html'],
  ['AARP — High costs push older Americans back to work (Feb. 5, 2026)', 'https://www.aarp.org/press/releases/2026-02-05-high-costs-older-americans-back-to-work/'],
  ['401k Specialist — 2027 Part B premium and Social Security COLA', 'https://401kspecialistmag.com/2027-medicare-part-b-premium-increase-smaller-than-social-security-cola/'],
  ['Nasdaq — Part B premium and COLA, 2024–2026', 'https://www.nasdaq.com/articles/social-securitys-historic-2027-cola-just-disappeared-programs-first-silver-lining-2023'],
];

export default function HomesteadSecurity() {
  return (
    <>
      <Head>
        <title>{title + ' | United for Accountability'}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
      </Head>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-gray-800">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">Independent pre-litigation research</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mt-2 mb-4">{title}</h1>
        <div role="note" className="border-l-4 border-amber-500 bg-amber-50 p-4 mb-8">
          <p className="font-semibold">Research open — no lawsuit has been filed.</p>
          <p className="mt-2">No claimant or defendant has been identified, and no finding of unlawful conduct has been made. Independent counsel review and case-specific standing analysis are pending. This is not legal, tax or financial advice or a request for personal evidence.</p>
        </div>
        <div className="border-l-4 border-blue-800 bg-blue-50 p-5 mb-8">
          <p className="text-xl font-bold text-blue-900">When a home is fully paid for, what protects the owner’s ability to remain in it once their income slows or stops?</p>
        </div>

        <Section id="principle" title="The question">
          <p className="font-semibold">A home that still requires a paycheck every year is held on condition, and the condition is income.</p>
          <p className="mt-3">Counties, schools, roads, shared buildings and insurance pools require funding, and these obligations pay for real services. This investigation does not presume any tax, premium or charge is unlawful. It asks whether the combined, rising cost of remaining in a paid-off primary home, and the enforcement mechanisms attached to each piece of it, cause avoidable and disproportionate loss of homes and equity among people whose income is fixed or declining.</p>
        </Section>

        <Section id="stack" title="The cost stack of a paid-off home">
          <div className="overflow-x-auto my-4">
            <table className="w-full text-left border border-gray-200">
              <caption className="text-left font-semibold mb-2">Recurring obligations and the consequence of non-payment</caption>
              <thead className="bg-gray-50"><tr><th scope="col" className="p-3">Obligation</th><th scope="col" className="p-3">Cost context</th><th scope="col" className="p-3">Possible consequence of non-payment</th></tr></thead>
              <tbody>{stack.map(([name, cost, consequence]) => <tr className="border-t border-gray-200 align-top" key={name}><td className="p-3 font-semibold">{name}</td><td className="p-3">{cost}</td><td className="p-3">{consequence}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="text-sm">National averages; actual costs and enforcement vary widely by state, county and household. Sources are listed below.</p>
        </Section>

        <Section id="retirement" title="Costs that outpace retirement income">
          <p>Social Security cost-of-living adjustments follow a general consumer price index. From 2024 through 2026 the standard Medicare Part B premium rose 5.9%, 5.9% and 9.7%, while the COLA was 3.2%, 2.5% and 2.8%. For 2027 the COLA is 3.6% and the Part B premium rises 3.2% to $209.40. Property tax and insurance increases are set by separate bodies and are not limited to either measure.</p>
          <p className="mt-3">AARP reported in February 2026 that 7% of retirees had returned to work in the preceding six months, and 48% of them named making money as the primary reason. Returning to work can trigger the Social Security earnings test before full retirement age and income-related Medicare premium adjustments.</p>
          <p className="mt-3">The investigation will measure the cost stack against actual retirement income over time rather than against home value, since equity cannot pay a recurring bill without a sale, a loan or a deferral program.</p>
        </Section>

        <Section id="tyler" title="Tyler v. Hennepin County and what it left open">
          <p>Geraldine Tyler owed about $2,300 in property tax on a Minneapolis condominium. With interest, penalties and costs the debt reached about $15,000. The county sold the property for $40,000 and kept the surplus. In <a className="underline text-blue-800" href="https://www.supremecourt.gov/opinions/22pdf/22-166_q861.pdf">Tyler v. Hennepin County, 598 U.S. 631 (2023)</a>, the Supreme Court unanimously held that she had plausibly alleged a taking: a government may sell property to satisfy a tax debt but may not keep value beyond the debt owed. The Court reversed dismissal of her claim; it did not itself order payment.</p>
          <p className="mt-3">The decision addressed surplus equity. It did not address whether the growth of a small debt through penalties and interest, or the sale of a primary residence for that debt, is proportionate. The Court did not reach Ms. Tyler’s Excessive Fines Clause argument. The investigation will review how each state has responded since 2023, including surplus-claim procedures, deadlines, notice and the treatment of third-party tax-lien purchasers.</p>
          <div className="border-l-4 border-blue-800 bg-blue-50 p-4 mt-5">
            <p className="font-semibold">The question for legal review</p>
            <p className="mt-1">Before a government or a private lienholder can dispossess the owner of a paid-off primary residence over a recurring-cost debt, what safeguards must exist to ensure the debt is accurate, the remedy is proportionate, less intrusive alternatives were offered, and the owner’s equity and housing are protected?</p>
          </div>
        </Section>

        <Section id="questions" title="Research questions">
          <ol className="space-y-3">
            {questions.map(([label, text], i) => (
              <li key={label} className="flex gap-3 rounded border border-blue-100 bg-blue-50 p-4">
                <span className="flex-none font-bold text-blue-900">Q{i + 1}</span>
                <span><span className="font-semibold">{label}.</span> {text}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="method" title="What the research will do">
          <ul className="list-disc pl-6 space-y-2">
            <li>Build household-level cost-stack models for paid-off primary homes by state and county, using public tax, insurance and fee data.</li>
            <li>Compare state senior and fixed-income property tax deferral, freeze, circuit-breaker and exemption programs, including eligibility limits, uptake and lien terms.</li>
            <li>Collect aggregate public records on tax-lien sales, tax foreclosures, force-placed insurance and municipal-charge liens involving owner-occupied homes, separating filings, completed sales and equity outcomes.</li>
            <li>Trace who receives penalties, interest, servicing fees, lien-purchase returns and sale proceeds, without presuming wrongdoing.</li>
            <li>Evaluate procedural due process, takings, excessive-fines and state constitutional questions with independent counsel, documenting both supporting and adverse authority.</li>
            <li>Coordinate with the companion <Link className="underline text-blue-800" href="/cases/hoa-constitutional-accountability">HOA authority research</Link> so association obligations are analyzed once, consistently.</li>
          </ul>
        </Section>

        <Section id="standing" title="Before any litigation">
          <p>Federal standing requires a concrete actual or imminent injury, causation and likely redressability. Each proposed claim also requires a viable legal basis, proper parties, jurisdiction and a timely remedy. This project is not an established class action or mass tort.</p>
          <p className="mt-3">Do not stop paying taxes, premiums or assessments, disregard notices or miss deadlines based on this research. If a tax sale, foreclosure or other urgent deadline is near, contact qualified local legal counsel, your county tax office about available deferral or hardship programs, or a HUD-approved housing counselor promptly. No public intake, recruitment or fundraising is activated for this investigation.</p>
        </Section>

        <Section id="sources" title="Sources">
          <ul className="list-disc pl-6 space-y-2">{sources.map(([label, href]) => <li key={href}><a className="underline text-blue-800" href={href}>{label}</a></li>)}</ul>
          <p className="mt-3 text-sm">Checked December 8, 2026. Figures are dated national baselines, not findings about any household.</p>
        </Section>

        <Section id="materials" title="Research and progress">
          <ul className="list-disc pl-6 space-y-2">
            <li><a className="underline text-blue-800" href="https://github.com/United-for-Accountability/mass-tort-platform/tree/main/docs/investigations/homestead-security-income-conditioned-ownership">Research framework</a></li>
            <li><a className="underline text-blue-800" href="https://github.com/United-for-Accountability/mass-tort-platform/issues/65">Research docket #65 (do not post personal evidence)</a></li>
          </ul>
        </Section>
        <Link href="/cases" className="underline text-blue-800">Back to the People’s Docket</Link>
      </main>
      <Footer />
    </>
  );
}

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={id + '-heading'} className="mb-8">
      <h2 id={id + '-heading'} className="text-2xl font-semibold text-blue-900 mb-3">{title}</h2>
      {children}
    </section>
  );
}
