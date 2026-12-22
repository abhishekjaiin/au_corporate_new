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

const PAGE_URL = "https://www.theaucorp.com/finland-to-india"

const toc = [
  { id: "before", label: "Before the company: do not become taxable by accident" },
  { id: "sectors", label: "Rules for typical Finnish businesses" },
  { id: "papers", label: "PRH and DVV" },
  { id: "tax", label: "Tax on money coming home" },
  { id: "staff", label: "Staff and social security" },
  { id: "size", label: "Start small, but complete" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a Finnish Oy own 100% of an Indian company?", a: "Yes, in most sectors on the automatic route." },
  { q: "Where do we get an apostille in Finland?", a: "From a notary public at the Digital and Population Data Services Agency (DVV)." },
  { q: "What is the Indian tax on dividends to Finland?", a: "10% at most under the 2010 treaty." },
  { q: "Can we hire one person in India without a company?", a: "For a short time, through an employer of record. If that person sells or signs for you, the Oy may become taxable in India." },
  { q: "Does Finland have a social security agreement with India?", a: "Yes. ETK issues the certificate of coverage." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "India entry strategy", desc: "Compare the ways in.", href: "/india-entry-strategy" },
  { title: "Hiring without a company", desc: "Employer of record and its limits.", href: "/hire-employees-in-india-without-a-company" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Sweden to India", desc: "For Nordic groups.", href: "/sweden-to-india" },
  { title: "Europe to India", desc: "The hub for European companies.", href: "/europe-to-india" },
]

export default function FinlandToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Finland to India: Set Up an Indian Subsidiary as a Finnish Oy"}
        description={"For a Finnish Oy: PRH extracts, DVV notary and apostille, 10% treaty tax, telecom and education rules, and how to avoid a taxable presence before you set up."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Finland to India" }]} />

      <GuideHero
        eyebrow={"Finland to India"}
        title={"Finland to India: Set Up an Indian Subsidiary as a Finnish Oy"}
        updated="22 December 2026"
        answer={<>A Finnish osakeyhtiö (Oy or Oyj) can own 100% of an Indian company in most sectors, without prior approval. You need an English Trade Register extract from PRH and an apostille from a notary at the Digital and Population Data Services Agency (DVV). India&apos;s treaty limits tax on dividends, interest, royalties and technical fees to 10%. A social security agreement covers staff sent from Finland.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="before" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Before the company: do not become taxable by accident</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many Finnish technology firms sell to India for years before they open there. A telecom or software project can create a <strong>taxable presence</strong> (permanent establishment) for the Oy itself. Warning signs:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>your engineers are on the customer&apos;s site for months;</li>
          <li>a consultant in India agrees prices in your name;</li>
          <li>you rent a desk or store equipment for a project;</li>
          <li>one employee &quot;just works from home&quot; in Bengaluru.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">If two of these apply, set up the Indian company first and move the contracts to it. Our <Link href="/india-entry-strategy" className="text-blue-800 font-semibold hover:underline">entry strategy guide</Link> compares the options.</p>

        <h2 id="sectors" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Rules for typical Finnish businesses</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Business</th><th scope="col" className="border border-gray-300 p-3 text-left">What India asks for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Telecom equipment</th><td className="border border-gray-300 p-3">Mandatory testing and certification; trusted source rules for network operators</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software and mobile games</th><td className="border border-gray-300 p-3">No licence; real-money games are restricted</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Lifts, cranes and forest machines</th><td className="border border-gray-300 p-3">Product standards, installation permits in each state</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Education and training</th><td className="border border-gray-300 p-3">Schools and degrees are regulated; training companies and learning apps are free to start</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Circular economy and waste</th><td className="border border-gray-300 p-3">Pollution board consent before a plant opens</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Health technology</th><td className="border border-gray-300 p-3">Medical device registration, by risk class</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">PRH and DVV</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Trade Register extract</strong> from the Finnish Patent and Registration Office (PRH), in English.</li>
          <li>Articles of association (yhtiöjärjestys), with a certified translation if needed.</li>
          <li>Board decision to invest, with the name of the signatory. Check <strong>nimenkirjoitusoikeus</strong>, the right to sign for the company.</li>
          <li>Passport copies and signatures before a <strong>notary public at DVV</strong>.</li>
          <li><strong>Apostille</strong> from the same DVV office.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">One appointment can cover steps 4 and 5. Finland and India have applied the apostille between them since 2009, when Finland withdrew an earlier objection. Older guides may still tell you to go to the embassy.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax on money coming home</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment</th><th scope="col" className="border border-gray-300 p-3 text-left">India takes at most</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical service fee</th><td className="border border-gray-300 p-3">10%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The current treaty was signed in 2010 and replaced one with higher rates. Whether the dividend is tax-free in Finland depends on your holding and on the treaty text, so ask your Finnish adviser before the first payment. Get the residence certificate from Vero.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Staff and social security</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The <strong>Finnish Centre for Pensions (ETK)</strong> issues the certificate of coverage. Apply before departure. The Indian company keeps a copy and leaves the employee out of provident fund for the period shown.</p>

        <p className="text-gray-600 leading-relaxed mb-4">For short project visits, check the visa type first. Installing or repairing equipment is not a &quot;business meeting&quot;.</p>

        <h2 id="size" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Start small, but complete</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Finnish companies often begin with three to ten people. A company of that size still needs a statutory audit, monthly tax filings and four board meetings a year, with an easier rule for some small companies. Budget for it: see <Link href="/annual-cost-of-running-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">the yearly running cost</Link>.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Setup with us is USD 750 to 1,000, including Indian government fees for share capital up to ₹10 lakh.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Already Selling to India from Finland?"} description={"Tell us who works there and what they do. We will check your tax exposure and set up the company if you need one."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "Finnish Patent and Registration Office", href: "https://www.prh.fi/en/" },
          { label: "DVV: notary services", href: "https://dvv.fi/en" },
          { label: "EPFO: social security agreements", href: "https://www.epfindia.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Already Selling to India from Finland?"} description={"Tell us who works there and what they do. We will check your tax exposure and set up the company if you need one."} />
    </main>
  )
}
