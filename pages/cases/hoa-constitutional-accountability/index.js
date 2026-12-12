import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

const title = 'Homeowners Association Authority, Residential Property Rights and Constitutional Accountability';
const url = 'https://www.unitedforaccountability.org/cases/hoa-constitutional-accountability';
const description = 'Independent pre-litigation research into HOA powers, household affordability, foreclosure, housing security and constitutional accountability. No lawsuit has been filed.';
const tracks = [
  'State statutes, local development requirements, recorded covenants and the source of each asserted power.',
  'Mandatory membership, meaningful consent, amendment procedures and the availability of alternatives.',
  'State action, private delegation, due process, equal protection, speech, association and property rights.',
  'Assessments, fines, liens, foreclosure, financial relationships and documented residential harm.',
  'Household affordability, wage and fixed-income pressures, equity loss, displacement and measures of human well-being.',
  'Judicial review and deference, including the limits of Loper Bright as an analogy.',
  'Standing, proper defendants, viable claims, independent counsel review and lawful remedies.',
  'A California pilot followed by a nationwide jurisdiction-by-jurisdiction review.',
];

export default function HoaConstitutionalAccountability() {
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
          <p className="mt-2">No claimant or defendant has been identified, and no finding of unlawful conduct has been made. Independent counsel review and case-specific standing analysis are pending. This is not legal advice or a request for personal evidence.</p>
        </div>
        <div className="border-l-4 border-blue-800 bg-blue-50 p-5 mb-8">
          <p className="text-xl font-bold text-blue-900">If our Constitution places limits on the authority of government over the people, under what circumstances can government lawfully authorize a private entity to exercise comparable powers without equivalent protections?</p>
        </div>
        <Section id="principle" title="The constitutional question">
          <p className="font-semibold">No state should be permitted to evade constitutional restraints by transferring an otherwise constitutionally constrained coercive function to a private organization.</p>
          <p className="mt-3">This proposed principle will be tested against established law. The investigation distinguishes legitimate shared-property maintenance and enforceable reciprocal obligations from possible exercises of state-attributable coercive power. The Constitution ordinarily limits government, not purely private conduct.</p>
        </Section>
        <Section id="authority" title="Where does the authority come from?">
          <p>For each challenged action, trace the applicable state law, local requirements, recorded covenants, association rules, specific enforcement mechanism and actual involvement of public officials. Corporate status alone neither confers governmental power nor establishes a constitutional violation.</p>
        </Section>
        <Section id="precedents" title="Legal boundaries">
          <p>In <a className="underline text-blue-800" href="https://www.law.cornell.edu/supremecourt/text/334/1">Shelley v. Kraemer</a>, judicial enforcement of racially restrictive covenants violated equal protection. That holding does not make every private covenant unconstitutional. <a className="underline text-blue-800" href="https://www.law.cornell.edu/supremecourt/text/17-1702">Manhattan Community Access Corp. v. Halleck</a> explains the limited circumstances in which private conduct can be attributed to the state.</p>
          <p className="mt-3"><a className="underline text-blue-800" href="https://www.law.cornell.edu/supremecourt/text/22-451">Loper Bright Enterprises v. Raimondo</a> overturned Chevron in federal administrative law. It does not invalidate HOA powers or automatically displace state-law judicial deference. Both favorable and adverse authorities must be evaluated.</p>
        </Section>
        <Section id="human-impact" title="What is happening to the people who live in these homes?">
          <p className="font-semibold">A home is not merely an asset. It is shelter, continuity, family security and, for many households, the product of decades of work.</p>
          <p className="mt-3">Homeowners can face recurring dues, unexpected special assessments, insurance increases, maintenance obligations, fines, interest, collection charges and legal expenses. A fixed mortgage does not mean a fixed cost of living. Even after the mortgage is paid off, mandatory association obligations may continue.</p>
          <p className="mt-3">A reduction in working hours, disability, illness, caregiving responsibility or retirement can reduce a household’s ability to absorb an unexpected bill. A resident may be financially secure on paper because of the value of the home, yet lack the cash to meet a new assessment. The investigation will examine how these pressures interact and whether enforcement practices worsen otherwise temporary hardship.</p>
          <p className="mt-3">These expenses are not all unnecessary: shared roofs, structural safety, roads, reserves and insurance require funding. The question is whether obligations are necessary, transparent, fairly allocated and enforceable through proportionate remedies that respect housing security.</p>
        </Section>
        <Section id="costs" title="The cost of belonging to a mandatory association">
          <p>In its 2024 American Community Survey, the U.S. Census Bureau reported that roughly one quarter of owner households paid homeowners association or condominium fees. The figures combine both kinds of fees and should not be treated as a count of detached-home HOAs alone.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
            {[
              ['21.6 million', 'Owner households paying HOA or condo fees in 2024'],
              ['$135 per month', 'Median fee among paying households in 2024'],
              ['About 3 million', 'Households paying more than $500 per month in 2024'],
              ['$184 per month', 'Median fee among paying households without a mortgage in 2024'],
            ].map(([value, label]) => (
              <div key={label} className="rounded border border-blue-100 bg-blue-50 p-4">
                <p className="text-2xl font-bold text-blue-900">{value}</p>
                <p className="mt-1">{label}</p>
              </div>
            ))}
          </div>
          <p className="text-sm">Source: <a className="underline text-blue-800" href="https://www.census.gov/library/stories/2025/09/condo-hoa-fees.html">Census Bureau, 2024 ACS analysis, September 11, 2025</a>. These are a dated national baseline, not 2026 estimates. Subsequent data are available in <a className="underline text-blue-800" href="https://data.census.gov/table/ACSDT1Y2025.B25143">2025 ACS table B25143</a>.</p>
          <h3 className="text-xl font-semibold text-blue-900 mt-6 mb-2">What does an additional mandatory charge mean in working hours?</h3>
          <p>The federal minimum wage for covered nonexempt workers is $7.25 per hour, effective since July 24, 2009. Many state and local wage floors are higher. The following calculation illustrates the cost at the federal floor; it is not an estimate of what HOA members typically earn.</p>
          <div className="overflow-x-auto my-4">
            <table className="w-full text-left border border-gray-200">
              <caption className="text-left font-semibold mb-2">Illustrative recurring charges, before taxes</caption>
              <thead className="bg-gray-50"><tr><th scope="col" className="p-3">Monthly charge</th><th scope="col" className="p-3">Annual charge</th><th scope="col" className="p-3">Gross work hours per month at $7.25</th></tr></thead>
              <tbody>{[[135,1620,'18.6'],[300,3600,'41.4'],[500,6000,'69.0'],[750,9000,'103.4']].map(([monthly,annual,hours]) => <tr className="border-t border-gray-200" key={monthly}><td className="p-3">${monthly.toLocaleString('en-US')}</td><td className="p-3">${annual.toLocaleString('en-US')}</td><td className="p-3">{hours}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="text-sm">Annual charge = monthly charge × 12; hours = monthly charge ÷ 7.25, rounded to one decimal. Excludes taxes, other expenses and special assessments. Wage source: <a className="underline text-blue-800" href="https://www.dol.gov/agencies/whd/minimum-wage/faq">U.S. Department of Labor</a>.</p>
          <p className="mt-4">A household cannot spend the same dollar on its association dues, groceries, medicine and electricity. Affordability must be examined using the complete household budget, including income after taxes, property taxes, insurance, utilities, necessary repairs, healthcare, transportation and retirement needs. The Census Bureau already includes applicable association fees in selected housing-cost measures; the research asks whether these costs and their consequences receive sufficient attention in public decisions.</p>
        </Section>
        <Section id="foreclosure" title="Yes, homeowners have lost their homes through HOA foreclosure">
          <p>A 2023 <a className="underline text-blue-800" href="https://coloradosun.com/2023/08/14/hoa-foreclosed-homes-auction-equity/">Colorado Sun investigation</a> identified approximately 3,000 HOA-initiated judicial foreclosure cases in Colorado beginning in 2018. <a className="underline text-blue-800" href="https://coloradosun.com/2024/07/08/colorado-hoa-foreclosure-new-laws/">Subsequent reporting</a> specified more than 250 auction sales through the study period ending June 2023. The findings concern one state and historical law, not a nationwide rate or a count of people who became homeless.</p>
          <p className="mt-3"><a className="underline text-blue-800" href="https://coloradosun.com/2024/04/15/colorado-hoa-law-changes-foreclosures/">April 2024 follow-up reporting</a> described a 2021 Aurora auction where a home sold for $5,000 against an association balance of $4,889.31. That reported example warrants examination of the complete court record, other liens, sale proceeds, redemption rights, net equity and eventual housing outcome before drawing legal conclusions about the case.</p>
          <p className="mt-3">The loss of a home can mean much more than the loss of title. It may disrupt employment, schooling, healthcare, family stability and retirement plans, and may destroy accumulated equity. The investigation will determine how often such harms occur and what remedies or safeguards exist.</p>
          <h3 className="text-xl font-semibold text-blue-900 mt-6 mb-2">How can an unpaid association obligation become a threat to ownership?</h3>
          <ol className="list-decimal pl-6 space-y-2">
            <li>A regular or special assessment becomes delinquent.</li>
            <li>Permitted collection costs, interest and legal fees may increase the balance.</li>
            <li>Where statutory and governing-document requirements are met, the association may record an assessment lien.</li>
            <li>Depending on the jurisdiction, the association may seek judicial or nonjudicial foreclosure, subject to thresholds, notice and other protections.</li>
            <li>A completed sale may transfer title; the distribution of proceeds, remaining debts and any redemption or equity protections depend on applicable law.</li>
          </ol>
          <p className="mt-3">This is a possible sequence, not an inevitable result. Fines and assessments are legally distinct, and not every charge can support a foreclosure lien. Under <a className="underline text-blue-800" href="https://law.justia.com/codes/california/code-civ/division-4/part-5/chapter-8/article-3/section-5720/">California Civil Code § 5720 (2025 text)</a>, assessment foreclosure generally requires at least $1,800 of qualifying delinquent assessments, excluding specified additional charges, or assessments more than 12 months overdue, with other statutory conditions. Verify current law for an actual case.</p>
          <p className="mt-3">Colorado subsequently enacted <a className="underline text-blue-800" href="https://leg.colorado.gov/bills/HB25-1043">HB25-1043 in 2025</a>, addressing owner equity and HOA foreclosure procedures, effective October 1, 2025. The law includes additional notice requirements, a procedure for an owner to request a court-ordered stay of auction to pursue a market sale, and additional reporting requirements. The investigation must evaluate post-reform outcomes rather than treat older incidents as proof of current practice.</p>
          <div className="border-l-4 border-blue-800 bg-blue-50 p-4 mt-5">
            <p className="font-semibold">The question for legal review</p>
            <p className="mt-1">When an association can use state-created mechanisms to dispossess a homeowner, what safeguards must the law require to ensure the debt is valid, the procedure is fair, the remedy is proportionate and the owner’s remaining equity is protected?</p>
          </div>
        </Section>
        <Section id="economy" title="Economic growth is not the same as housing security">
          <p>The <a className="underline text-blue-800" href="https://apps.bea.gov/well-being/">Bureau of Economic Analysis</a> explains that GDP measures economic production rather than economic well-being. The United States does separately measure wages, poverty, housing costs and aspects of household welfare. Those statistics should be read alongside GDP and market performance, not confused with them.</p>
          <p className="mt-3">Economic output can grow while some homeowners fall behind on mandatory obligations or lose the ability to remain in their homes. Spending on repairs and professional services can be reflected in economic activity, but GDP alone cannot establish whether a household is financially secure, has adequate food or healthcare, or retains its housing. A foreclosure is not by itself new economic production, and not every financial transfer increases GDP.</p>
          <p className="mt-3">For this investigation, the central question is whether institutions are evaluating their decisions against the actual conditions of the people affected. A community can have a balanced association budget or rising property values while individual residents experience severe hardship. Neither fact cancels the other.</p>
          <p className="mt-3">Proposed human-impact measures include housing-cost-to-income ratios, residual income after essential expenses, assessment arrears, special-assessment shock, the share of debts attributable to collection costs, foreclosure filings and completed sales, equity retained or lost, subsequent housing stability, and the effects on seniors, disabled residents and households with children. These are research measures, not completed findings.</p>
        </Section>
        <Section id="accountability" title="What accountability would require">
          <p>The investigation will examine whether existing laws provide adequate independent review, fair notice, transparent accounting, meaningful consent and proportionate enforcement, and will compare alternative collection mechanisms that preserve legitimate shared-property obligations.</p>
          <ul className="list-disc pl-6 space-y-2 mt-3">
            <li>Identify the statute or recorded obligation supporting each claimed power; review whether local governments required the association in the first place.</li>
            <li>Separate essential shared maintenance from discretionary restrictions, penalties and administrative charges.</li>
            <li>Trace who receives dues, collection fees, legal fees and sale proceeds, without presuming wrongdoing or treating every charge as profit.</li>
            <li>Examine affordable payment plans, hardship protections, independent dispute resolution and the consequences of substituting less intrusive remedies for foreclosure.</li>
            <li>Request public records and aggregate statistics to distinguish foreclosure filings, completed sales, evictions, equity losses and homelessness; do not equate these outcomes without evidence.</li>
            <li>Study how to preserve safe buildings, infrastructure funding and the rights of other owners while preventing avoidable housing loss.</li>
          </ul>
          <p className="mt-4 font-semibold">A legal system should be able to explain not only how an authority was created, but how the people subject to it are protected. The purpose of the investigation is to test that question through evidence, independent legal review and applicable law.</p>
        </Section>
        <Section id="tracks" title="Research tracks">
          <ul className="list-disc pl-6 space-y-2">{tracks.map((track) => <li key={track}>{track}</li>)}</ul>
        </Section>
        <Section id="standing" title="Before any litigation">
          <p>Federal standing requires a concrete actual or imminent injury, causation and likely redressability. Each proposed claim also requires a viable legal basis, proper parties, jurisdiction and a timely remedy. The project is not an established class action or mass tort.</p>
          <p className="mt-3">Do not stop paying assessments, disregard legal notices or miss deadlines based on this research. If foreclosure or another urgent deadline is imminent, seek qualified local legal counsel promptly. No public intake, recruitment or fundraising is activated for this investigation.</p>
        </Section>
        <Section id="materials" title="Research and progress">
          <p>United for Accountability conducts independent legal research. Public materials are preliminary and subject to correction and counsel review.</p>
          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li><a className="underline text-blue-800" href="https://github.com/United-for-Accountability/mass-tort-platform/tree/main/docs/investigations/hoa-constitutional-accountability">Research framework and sources</a></li>
            <li><a className="underline text-blue-800" href="https://github.com/United-for-Accountability/mass-tort-platform/issues/60">Research docket #60 (do not post personal evidence)</a></li>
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
