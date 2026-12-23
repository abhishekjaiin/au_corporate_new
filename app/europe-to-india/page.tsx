import { RuleSources } from "@/components/guide/RuleSources"
import Link from "@/components/SiteLink"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/europe-to-india"

const toc = [
  { id: "countries", label: "Country guides and key differences" },
  { id: "netherlands", label: "Netherlands, France and Switzerland in short" },
  { id: "fta", label: "The India-EU free trade agreement" },
  { id: "gdpr", label: "GDPR and India's DPDP Act" },
  { id: "steps", label: "Setup steps for any European parent" },
  { id: "years", label: "Two financial years" },
  { id: "other-eu", label: "Notes for other European countries" },
  { id: "home-tax", label: "How Indian dividends are taxed at home" },
  { id: "why-europe", label: "Why European groups set up in India" },
  { id: "costs-eu", label: "Fees and timeline for European parents" },
  { id: "eu-mistakes", label: "Common mistakes European parents make" },
  { id: "european-first-year", label: "The first year for a European-owned Indian subsidiary" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a Dutch BV own an Indian subsidiary?", a: "Yes, up to 100% in most sectors under the Automatic Route." },
  { q: "What is the dividend withholding rate from India to the Netherlands?", a: "10% under the India-Netherlands treaty text; India's Supreme Court held in 2023 that the most-favoured-nation clause does not lower it without a notification." },
  { q: "Does the India-EU FTA change how a subsidiary is set up?", a: "No. It covers trade; company, FEMA and tax rules are unchanged, and it is not yet in force." },
  { q: "Is GDPR relevant to an Indian subsidiary?", a: "Yes. Transfers of EU personal data to India need standard contractual clauses or binding corporate rules." },
  { q: "Do posted European staff pay Indian provident fund?", a: "Not if their country has a social security agreement with India and they hold a certificate of coverage; otherwise they contribute as international workers." },
  { q: "How long does it take a European company to set up in India?", a: "About 4 to 6 weeks from complete, apostilled documents, including bank account opening." },
  { q: "Which European countries have social security agreements with India?", a: "Several, including the Netherlands, Germany, France, Belgium, Denmark, Finland, Sweden and Austria; a certificate of coverage is needed for each posted employee." },
  { q: "Do European directors need to travel to India?", a: "No. Directors sign digitally and documents are authenticated at home." },
]

const relatedCards = [
  { title: "Germany to India", desc: "Our services and resources for German companies.", href: "/germany-to-india" },
  { title: "Spain to India", desc: "Our services and resources for Spanish companies.", href: "/spain-to-india" },
  { title: "India subsidiary registration", desc: "Our incorporation service.", href: "/india-subsidiary-registration" },
  { title: "Cost of setting up a subsidiary", desc: "One-time and annual costs.", href: "/cost-of-setting-up-a-subsidiary-in-india" },
  { title: "Netherlands to India", desc: "For a Dutch BV.", href: "/netherlands-to-india" },
  { title: "France to India", desc: "For an SAS or SARL.", href: "/france-to-india" },
  { title: "Switzerland to India", desc: "For an AG or GmbH.", href: "/switzerland-to-india" },
  { title: "Austria to India", desc: "For a GmbH, FlexCo or AG.", href: "/austria-to-india" },
  { title: "Italy to India", desc: "For an SpA or Srl.", href: "/italy-to-india" },
  { title: "Belgium to India", desc: "For a BV/SRL or NV/SA.", href: "/belgium-to-india" },
  { title: "Ireland to India", desc: "For an Irish Ltd or DAC.", href: "/ireland-to-india" },
  { title: "Sweden to India", desc: "For a Swedish AB.", href: "/sweden-to-india" },
  { title: "Denmark to India", desc: "For an ApS or A/S.", href: "/denmark-to-india" },
  { title: "Norway to India", desc: "For a Norwegian AS.", href: "/norway-to-india" },
  { title: "Finland to India", desc: "For a Finnish Oy.", href: "/finland-to-india" },
  { title: "Poland to India", desc: "For a sp. z o.o. or S.A.", href: "/poland-to-india" },
]

export default function EuropeToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Set Up a Subsidiary in India from Europe: Guide for EU Companies"}
        description={"How European companies set up a subsidiary in India: country differences, tax treaties, social security agreements, the India-EU trade agreement, GDPR transfers and setup steps."}
        datePublished="2026-11-07"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Europe to India" }]} />

      <GuideHero
        eyebrow="India Entry Services for European Companies"
        title="Set Up a Subsidiary in India from Europe"
        dek="We incorporate Indian subsidiaries for European companies and run their FEMA/RBI filings, tax and compliance, with 14 country guides, from Germany and France to Austria, Italy and the Nordic countries."
        updated="22 December 2026"
        answer={
          <>
          A European company usually sets up in India through a private limited subsidiary, wholly owned on the Automatic Route with no prior approval in most sectors. The Netherlands is also a common holding location for groups investing in India. Documents are apostilled in the home country (German papers are legalised by the Indian mission instead), the company is incorporated in about 4 to 6 weeks, and FC-GPR is filed within 30 days of allotting shares. Each country has its own tax treaty with India, several have social security agreements that keep posted staff in home schemes, GDPR applies to personal data sent to the Indian company, and the India-EU free trade agreement, concluded in January 2026, is expected to lower tariffs once in force. It will not change how an Indian subsidiary is formed, funded or taxed.
          </>
        }
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="countries" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Country guides and key differences</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Country</th><th scope="col" className="border border-gray-300 p-3 text-left">Guide</th><th scope="col" className="border border-gray-300 p-3 text-left">Points specific to the country</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Germany</th><td className="border border-gray-300 p-3"><Link href="/germany-to-india" className="text-blue-800 font-semibold hover:underline">Germany to India</Link></td><td className="border border-gray-300 p-3">Legalisation by the Landgericht and Indian mission, not an apostille; 10% treaty rate on dividends; Section 8b exemption at home</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Spain</th><td className="border border-gray-300 p-3"><Link href="/spain-to-india" className="text-blue-800 font-semibold hover:underline">Spain to India</Link></td><td className="border border-gray-300 p-3">Apostille and sworn translation; Spanish participation exemption</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Netherlands</th><td className="border border-gray-300 p-3"><Link href="/netherlands-to-india" className="text-blue-800 font-semibold hover:underline">Netherlands to India</Link></td><td className="border border-gray-300 p-3">Dutch BV as parent or holding company; treaty and social security agreement</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">France</th><td className="border border-gray-300 p-3"><Link href="/france-to-india" className="text-blue-800 font-semibold hover:underline">France to India</Link></td><td className="border border-gray-300 p-3">Treaty with India; social security agreement for posted workers</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Switzerland (not EU)</th><td className="border border-gray-300 p-3"><Link href="/switzerland-to-india" className="text-blue-800 font-semibold hover:underline">Switzerland to India</Link></td><td className="border border-gray-300 p-3">Cantonal apostille; EFTA trade agreement in force; 72 months of social security cover</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Austria</th><td className="border border-gray-300 p-3"><Link href="/austria-to-india" className="text-blue-800 font-semibold hover:underline">Austria to India</Link></td><td className="border border-gray-300 p-3">Firmenbuch extract; 10% treaty rate on all four payments; staff cover</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Italy</th><td className="border border-gray-300 p-3"><Link href="/italy-to-india" className="text-blue-800 font-semibold hover:underline">Italy to India</Link></td><td className="border border-gray-300 p-3">Sworn translation; treaty leaves up to 20% on royalties and technical fees</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Belgium</th><td className="border border-gray-300 p-3"><Link href="/belgium-to-india" className="text-blue-800 font-semibold hover:underline">Belgium to India</Link></td><td className="border border-gray-300 p-3">Electronic apostille; 15% on dividends; staff cover</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ireland</th><td className="border border-gray-300 p-3"><Link href="/ireland-to-india" className="text-blue-800 font-semibold hover:underline">Ireland to India</Link></td><td className="border border-gray-300 p-3">No translation; 10% treaty rate; dividend exemption since 2025</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sweden</th><td className="border border-gray-300 p-3"><Link href="/sweden-to-india" className="text-blue-800 font-semibold hover:underline">Sweden to India</Link></td><td className="border border-gray-300 p-3">English papers; 10% treaty rate; staff cover up to 24 months</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Denmark</th><td className="border border-gray-300 p-3"><Link href="/denmark-to-india" className="text-blue-800 font-semibold hover:underline">Denmark to India</Link></td><td className="border border-gray-300 p-3">15% on dividends and up to 20% on royalties; staff cover</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Norway</th><td className="border border-gray-300 p-3"><Link href="/norway-to-india" className="text-blue-800 font-semibold hover:underline">Norway to India</Link></td><td className="border border-gray-300 p-3">Not EU; EFTA trade agreement in force; 10% treaty rate</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Finland</th><td className="border border-gray-300 p-3"><Link href="/finland-to-india" className="text-blue-800 font-semibold hover:underline">Finland to India</Link></td><td className="border border-gray-300 p-3">Notary and apostille in one visit; 10% treaty rate</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Poland</th><td className="border border-gray-300 p-3"><Link href="/poland-to-india" className="text-blue-800 font-semibold hover:underline">Poland to India</Link></td><td className="border border-gray-300 p-3">10% on dividends, 15% on royalties; no staff cover</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Other EU countries</th><td className="border border-gray-300 p-3">Contact us</td><td className="border border-gray-300 p-3">Each has its own treaty; most use an apostille</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="netherlands" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Netherlands, France and Switzerland in short</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          <strong>Netherlands.</strong> A Dutch BV uses a KVK extract with a district court apostille. Indian dividends are taxed at 10% and are usually exempt at home. See <Link href="/netherlands-to-india" className="text-blue-800 font-semibold hover:underline">the guide for a Dutch BV</Link>.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          <strong>France.</strong> Notaries, not the cour d&apos;appel, have issued the apostille since 1 May 2025. A 2026 protocol will change the dividend rate once it is in force. See <Link href="/france-to-india" className="text-blue-800 font-semibold hover:underline">the guide for a French SAS or SARL</Link>.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          <strong>Switzerland.</strong> The canton issues the apostille, and a trade agreement with India has been in force since 1 October 2025. See <Link href="/switzerland-to-india" className="text-blue-800 font-semibold hover:underline">the guide for a Swiss AG or GmbH</Link>.
        </p>

        <h2 id="fta" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The India-EU free trade agreement</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Negotiators concluded the India-EU free trade agreement on 27 January 2026. It was signed in Brussels on 16 December 2026. It is not yet in force: European Parliament consent and Indian ratification are expected to run into 2027. Once in force, it is expected to lower tariffs on industrial goods such as machinery and components, improve services access and clarify rules for business visitors and intra-company transfers. It will not change the Companies Act, FEMA, the FDI Policy or the tax treaties, so setting up and running the Indian company works the same way. Separately, India&apos;s agreement with the EFTA states (Switzerland, Norway, Iceland and Liechtenstein) is relevant for groups based there.
        </p>

        <h2 id="gdpr" className="text-2xl font-bold text-gray-900 mt-12 mb-4">GDPR and India&apos;s DPDP Act</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Sending personal data from the EU to the Indian subsidiary is a restricted transfer under the GDPR. India has no EU adequacy decision, so groups use standard contractual clauses with a transfer impact assessment, or binding corporate rules. The Indian company must also meet India&apos;s Digital Personal Data Protection Act as its main duties start on 13 May 2027. Many EU groups also involve works councils at home before rolling out shared HR systems to India. See <Link href="/germany-to-india/data-protection-gdpr-dpdp" className="text-blue-800 font-semibold hover:underline">GDPR and DPDP for German companies</Link>.
        </p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Setup steps for any European parent</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Board decision on the structure, capital, directors and the resident director.</li>
          <li>Register extract, articles and resolution notarised, apostilled and translated where needed.</li>
          <li>Digital signatures for directors; name reservation through SPICe+.</li>
          <li>Incorporation with PAN and TAN.</li>
          <li>Bank account and capital remittance in euros.</li>
          <li>Allotment within 60 days and FC-GPR within 30 days of allotment.</li>
        </ol>
        <p className="text-gray-600 leading-relaxed mb-4">
          See <Link href="/india-subsidiary-registration" className="text-blue-800 font-semibold hover:underline">India subsidiary registration</Link>, <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">the cost of setting up a subsidiary</Link> and <Link href="/resident-director-services-india" className="text-blue-800 font-semibold hover:underline">resident director services</Link>.
        </p>

        <h2 id="years" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two financial years</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Most European groups close on 31 December, while the Indian company&apos;s year runs from 1 April to 31 March. Group consolidation uses Indian management accounts to 31 December; the Indian audit runs between April and September, and the FLA return to the RBI is due by 15 July. See the <Link href="/compliance-calendar" className="text-blue-800 font-semibold hover:underline">compliance calendar</Link>.
        </p>
        <h2 id="other-eu" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Notes for other European countries</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Italian, Belgian, Swedish, Danish, Finnish, Irish, Austrian and Polish companies follow the same steps. Each country has its own tax treaty with India, most belong to the Apostille Convention, and several, including Belgium, Denmark, Finland, Sweden and Austria, have social security agreements with India. Swiss and Norwegian companies are outside the EU but covered by India&apos;s trade agreement with the EFTA states. Tell us where the parent is based and we will set out the treaty rates and the documents for that country.
        </p>

        <h2 id="home-tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How Indian dividends are taxed at home</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Most European countries exempt dividends from a substantial shareholding in a foreign company, wholly or largely, under a participation exemption, while India withholds tax at the treaty rate when the dividend is paid. In such cases the Indian withholding is usually the final tax cost. Royalties and service fees, by contrast, are taxed at home with a credit for Indian tax. Confirm the position with the parent&apos;s home-country adviser before choosing how to bring profits back.
        </p>
        <h2 id="why-europe" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why European groups set up in India</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          European companies use India for three main purposes: selling into one of the world&apos;s largest and fastest-growing markets, manufacturing for India and for export, and running engineering, IT, finance and support teams for the group. Germany, the Netherlands, France and the Nordic countries have long-established groups in India, and mid-sized European firms increasingly follow, often starting with a small team that grows into a full capability centre. See <Link href="/gcc-setup-india" className="text-blue-800 font-semibold hover:underline">GCC setup in India</Link>.
        </p>

        <h2 id="costs-eu" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Fees and timeline for European parents</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate gives you a fixed fee in writing before work starts, and the first consultation is free. Incorporation usually takes 4 to 6 weeks from complete documents. Ongoing accounting, tax, payroll and FEMA work is available as a package tailored to your company. See <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">the cost of setting up a subsidiary in India</Link>.
        </p>
        <h2 id="eu-mistakes" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Common mistakes European parents make</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Copying home-country employment contracts instead of drafting Indian ones under the labour codes.</li>
          <li>Sending staff without a certificate of coverage where a social security agreement exists.</li>
          <li>Remitting capital from a group treasury entity rather than the shareholder named in the documents.</li>
          <li>Assuming the trade agreement changes company or tax rules.</li>
          <li>Running transfers of personal data to India before standard contractual clauses are signed.</li>
          <li>Leaving the resident director decision until after the documents are apostilled.</li>
        </ul>
        <p className="text-gray-600 leading-relaxed mb-4">
          Each of these is easy to avoid if it is settled before incorporation.
        </p>




        <h2 id="european-first-year" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The first year for a European-owned Indian subsidiary</h2>
        <p className="text-gray-700 mb-4">Once the Indian subsidiary is incorporated, the first twelve months follow a similar pattern for parents from any European country. Knowing it in advance helps the parent&apos;s finance team plan.</p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-8">
          <li>Within 30 days: hold the first board meeting and appoint the first statutory auditor.</li>
          <li>Within 60 days of receiving the share capital: allot shares to the parent, then file Form FC-GPR within 30 days of allotment.</li>
          <li>Within 180 days of incorporation: file the declaration of commencement of business (Form INC-20A).</li>
          <li>Every month: deposit tax withheld at source and file GST returns if registered.</li>
          <li>By 15 July: file the annual return on foreign liabilities and assets with the Reserve Bank of India.</li>
          <li>After 31 March: finalise the accounts, complete the statutory audit and, if the subsidiary bills the parent, prepare transfer pricing documentation.</li>
        </ul>
        <p className="text-gray-700 mb-4">Because most European parents close their books on 31 December while the Indian year ends on 31 March, the subsidiary usually prepares a second set of figures at the European year end for consolidation. Agree the reporting package, the deadlines and the accounting framework, local Indian standards or IFRS, with the group finance team before the first quarter closes.</p>
        <p className="text-gray-700 mb-4">European parents should also plan intercompany agreements early. Whether the Indian subsidiary provides software development, back-office support or distribution, the agreement and the pricing method should be in place before the first invoice, so that the transfer pricing documentation at the year end describes what actually happened.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.
        </p>
        <GuideCTA title={"Setting Up in India from Europe?"} description={"Tell us where the parent is based and what the Indian company will do, and we will confirm the route, documents in a free consultation."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-6">Related Services and Resources</h2>
        <div className="mb-10">
          <GuideRelatedCards cards={relatedCards} />
        </div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["apostille", "fema-reporting", "companies", "foreign-investment", "dpdp"]} />
        <GuideSources
          sources={[
            { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
            { label: "Income Tax Department of India: tax treaties", href: "https://www.incometax.gov.in/" },
            { label: "European Commission: EU-India trade", href: "https://policy.trade.ec.europa.eu/" },
          ]}
        />

        <p className="text-sm text-gray-500 mt-6">
          Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.
        </p>
      </article>

      <GuideLeadForm title={"Setting Up in India from Europe?"} description={"Tell us where the parent is based and what the Indian company will do, and we will confirm the route, documents in a free consultation."} />
    </main>
  )
}
