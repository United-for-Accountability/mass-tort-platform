import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

const slug = 'international-accountability-constitutional-rights';
const pageUrl = `https://www.unitedforaccountability.org/cases/${slug}`;
const repoDocs =
  'https://github.com/United-for-Accountability/mass-tort-platform/tree/main/docs/investigations/international-accountability-constitutional-rights';
const docketIssue = 'https://github.com/United-for-Accountability/mass-tort-platform/issues/56';
const title = 'International War Crimes Accountability, Constitutional Rights and Human Sovereignty';
const metaDescription =
  'An independent legal research project examining U.S. laws that limit international war crimes accountability, historical U.S. cooperation with international courts, and constitutional questions. Research only: no lawsuit has been filed or authorized.';

const labelStyles = {
  Verified: 'bg-green-100 text-green-900 border-green-300',
  Reported: 'bg-blue-100 text-blue-900 border-blue-300',
  'Legally unresolved': 'bg-purple-100 text-purple-900 border-purple-300',
  'Novel theory': 'bg-amber-100 text-amber-900 border-amber-300',
};

const statusRows = [
  ['Classification', 'Independent legal research (not a lawsuit, not a pre-litigation case, not a mass tort)'],
  ['Litigation', 'None filed. None authorized.'],
  ['Independent counsel review', 'Pending'],
  ['Public participation', 'Not activated. No petition, sign-up or data collection.'],
  ['Funding', 'No fund established. No donations solicited or accepted.'],
  ['Research docket', 'Issue #56'],
];

const findings = [
  {
    label: 'Verified',
    text: 'Federal law (22 U.S.C. § 7423) bars U.S. courts, federal agencies and state and local governments from cooperating with or supporting the International Criminal Court, and from extraditing anyone to it, subject to narrow exceptions.',
  },
  {
    label: 'Verified',
    text: 'In December 2022 Congress created an exception allowing assistance to the ICC for investigations of foreign nationals related to the situation in Ukraine (22 U.S.C. §§ 7423(h), 7433).',
  },
  {
    label: 'Verified',
    text: 'Since January 2023, U.S. courts can try war crimes committed anywhere by a person present in the United States (18 U.S.C. § 2441), but only with written certification by a senior Justice Department official, which courts cannot review.',
  },
  {
    label: 'Reported',
    text: 'Since February 2025, Executive Order 14203 has authorized sanctions on ICC officials. Secondary sources report that the ICC itself was designated in October 2026. Federal courts have protected some U.S. human-rights advocates’ communications with the ICC on First Amendment grounds.',
  },
  {
    label: 'Reported',
    text: 'The United States has facilitated transfers of foreign suspects to the ICC from abroad, including Bosco Ntaganda’s 2013 surrender at the U.S. Embassy in Kigali. It has never surrendered anyone from U.S. territory to the ICC. It did surrender a genocide suspect to the UN tribunal for Rwanda under a 1996 statute.',
  },
  {
    label: 'Reported',
    text: 'In June 2026 the Supreme Court held in Cisco Systems v. Doe that courts may not create new causes of action under the Alien Tort Statute, sharply limiting civil human-rights litigation.',
  },
  {
    label: 'Legally unresolved',
    text: 'Federal law has no general crimes-against-humanity offense, no crime of aggression and no codified command responsibility. Closing these gaps would require legislation.',
  },
  {
    label: 'Novel theory',
    text: 'Whether the Ninth Amendment supports an enforceable right to protection of life against unlawful government action. No court has recognized such a right. The research treats it as a theory to test with counsel, not established law.',
  },
];

const tracks = [
  'ICC cooperation statutes, waivers and sanctions',
  'Extradition and international surrender',
  'Domestic war crimes, genocide and torture prosecution',
  'Ninth Amendment, Fifth Amendment and popular sovereignty',
  'Civil remedies, immunity and standing',
  'International humanitarian law and treaties',
  'Evidence preservation and atrocity prevention',
  'Historical U.S. cooperation with international courts',
  'Homeland Security Investigations’ Human Rights Violators and War Crimes Center',
  'ICC referral, warrant and surrender pathways',
  'A proposed public-initiated constitutional law review (concept only)',
  'Voluntary international funding and its legal limits',
  'Venezuela, sovereignty and natural resources',
  'The full chain of responsibility, without guilt by association',
  'Institutional independence and safeguards against misuse',
];

const principles = [
  'No one is presumed guilty because of nationality, citizenship, religion, wealth, political affiliation, employment, a legislative vote or taxpayer status.',
  'The same legal standards are applied to every government, including the United States and its allies, and to any administration, including one that supports this project.',
  'Accused persons keep every protection: presumption of innocence, counsel, habeas corpus and independent courts.',
  'No victim or family should ever have to pay for access to justice.',
  'Preventing unlawful harm is the primary measure of success, not arrests alone.',
];

export default function InternationalAccountabilityResearch() {
  return (
    <>
      <Head>
        <title>{`${title} | United for Accountability`}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />
      </Head>

      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-gray-800">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">Independent legal research</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mt-2 mb-4">{title}</h1>

        <div role="note" className="border-l-4 border-amber-500 bg-amber-50 p-4 mb-8">
          <p className="font-semibold">Independent legal research — no lawsuit has been filed or authorized.</p>
          <p className="mt-1">
            This is not a lawsuit, a class action or a mass tort. It accuses no one of a crime and makes no finding that any
            government, official, company or person acted unlawfully. It is not legal advice. Independent counsel review is
            pending.
          </p>
        </div>

        <Section id="status" title="Project status">
          <div className="overflow-x-auto">
            <table className="w-full text-left border border-gray-200">
              <tbody>
                {statusRows.map(([k, v]) => (
                  <tr key={k} className="border-t border-gray-200">
                    <th scope="row" className="p-3 align-top font-semibold bg-gray-50 w-1/3">
                      {k}
                    </th>
                    <td className="p-3">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="question" title="The question">
          <p>
            Which human-created laws, policies, institutions and financial structures prevent lawful accountability for war
            crimes and the protection of life? And which lawful, constitutional reforms could address them, while protecting
            the rights of victims, witnesses and accused persons alike?
          </p>
          <p className="mt-3">
            The project starts from a moral principle, <em>Life Before the Structures We Create</em>. It keeps that principle
            separate from what the law currently enforces.
          </p>
        </Section>

        <Section id="findings" title="Selected research findings">
          <ul className="space-y-4">
            {findings.map((f) => (
              <li key={f.text} className="flex flex-col sm:flex-row sm:items-start gap-2">
                <StatusLabel label={f.label} />
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-600">
            “Verified” means the source text was read. “Reported” means it was confirmed through reputable secondary sources and
            still needs primary-source confirmation. Every finding is a draft pending counsel review.
          </p>
        </Section>

        <Section id="tracks" title="Research tracks">
          <ul className="list-disc pl-6 space-y-1">
            {tracks.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Section>

        <Section id="principles" title="Safeguards">
          <ul className="list-disc pl-6 space-y-2">
            {principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Section>

        <Section id="independence" title="Independence">
          <p>
            United for Accountability’s research is independent of the Cordova 2028 presidential campaign. Campaign proposals,
            including the proposed Executive Order 2029-01, are analyzed as outside documents. No campaign official, donor or
            government official directs research outcomes, and the findings do not depend on any election.
          </p>
        </Section>

        <Section id="materials" title="Research materials">
          <p>
            The draft research memoranda, registers and source lists are published in the project’s public repository for
            transparency. They are drafts for independent counsel review.
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1">
            <li>
              <a className="text-blue-700 underline" href={repoDocs}>
                Research memoranda and registers (GitHub)
              </a>
            </li>
            <li>
              <a className="text-blue-700 underline" href={docketIssue}>
                Research docket: issue #56 (GitHub)
              </a>
            </li>
          </ul>
        </Section>

        <p className="mt-10">
          <Link href="/cases" className="text-blue-700 underline">
            Back to the People’s Docket
          </Link>
        </p>
      </main>

      <Footer />
    </>
  );
}

function Section({ id, title, children }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mb-10">
      <h2 id={`${id}-heading`} className="text-2xl font-semibold text-blue-900 mb-3">
        {title}
      </h2>
      {children}
    </section>
  );
}

function StatusLabel({ label }) {
  return (
    <span
      className={`inline-block shrink-0 border rounded px-2 py-0.5 text-xs font-semibold ${labelStyles[label] || 'bg-gray-100 text-gray-900 border-gray-300'}`}
    >
      {label}
    </span>
  );
}
