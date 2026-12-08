import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

const title = 'Homeowners Association Authority, Residential Property Rights and Constitutional Accountability';
const url = 'https://www.unitedforaccountability.org/cases/hoa-constitutional-accountability';
const description = 'Independent pre-litigation research into the legal source, limits and enforcement of homeowners association powers. No lawsuit has been filed.';
const tracks = [
  'State statutes, local development requirements, recorded covenants and the source of each asserted power.',
  'Mandatory membership, meaningful consent, amendment procedures and the availability of alternatives.',
  'State action, private delegation, due process, equal protection, speech, association and property rights.',
  'Assessments, fines, liens, foreclosure, financial relationships and documented residential harm.',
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
