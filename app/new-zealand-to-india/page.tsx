import { RuleSources } from "@/components/guide/RuleSources"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/new-zealand-to-india"

const toc = [
  { id: "fta", label: "What changed on 20 October 2026" },
  { id: "year", label: "A rare advantage: the same financial year" },
  { id: "fit", label: "Setups that suit New Zealand companies" },
  { id: "papers", label: "Papers: English, quick, but far away" },
  { id: "tax", label: "Tax on both sides" },
  { id: "time", label: "Time zones and staff" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is the India-New Zealand free trade agreement in force?", a: "Yes, since 20 October 2026." },
  { q: "Can a New Zealand company own 100% of an Indian company?", a: "Yes, in most sectors on the automatic route." },
  { q: "Does the agreement cover dairy?", a: "India kept most dairy products out. Check your exact tariff code." },
  { q: "Do New Zealand papers need an apostille?", a: "Yes, from the Department of Internal Affairs, after a notary public has certified them." },
  { q: "What tax does India take from dividends to New Zealand?", a: "15% at most under the treaty." },
  { q: "Can one person own and run the Indian company?", a: "No. A private limited company needs two shareholders and two directors, one of them resident in India." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Import export code", desc: "Needed before goods move.", href: "/import-export-code-india" },
  { title: "Australia to India", desc: "For groups on both sides of the Tasman.", href: "/australia-to-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Resident director service", desc: "For your first year.", href: "/resident-director-services-india" },
  { title: "Cost of setting up", desc: "Every fee, in one place.", href: "/cost-of-setting-up-a-subsidiary-in-india" },
]

export default function NewZealandToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"New Zealand to India: Set Up an Indian Company Under the New Trade Deal"}
        description={"For New Zealand companies: what the India FTA in force since 20 October 2026 changes, one shared 31 March year end, apostille from DIA, 15% dividend tax."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "New Zealand to India" }]} />

      <GuideHero
        eyebrow={"New Zealand to India"}
        title={"New Zealand to India: Set Up an Indian Company Under the New Trade Deal"}
        updated="22 December 2026"
        answer={<>A New Zealand company can own 100% of an Indian company in most sectors, without prior approval. The India-New Zealand Free Trade Agreement has been in force since 20 October 2026. Papers are in English and get an apostille from the Department of Internal Affairs. India&apos;s treaty limits tax to 15% on dividends and 10% on interest, royalties and technical fees. Both countries often use the same 31 March year end.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="fta" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What changed on 20 October 2026</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">What it means for a New Zealand business</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Goods into New Zealand</th><td className="border border-gray-300 p-3">Indian goods enter with no duty, useful if you source from India</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Goods into India</th><td className="border border-gray-300 p-3">Duty falls on many products, at once or in steps; some farm goods, dairy above all, are largely left out</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Services</th><td className="border border-gray-300 p-3">Clearer access in the listed sectors; check yours</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">People</th><td className="border border-gray-300 p-3">New temporary entry visas for Indian professionals going to New Zealand</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">You get the lower duty only with proof that the goods are of New Zealand origin. Check the tariff code and the origin rule before you set a price.</p>

        <p className="text-gray-600 leading-relaxed mb-4">The agreement does not remove the need for a local company if you want staff, stock or invoices in rupees.</p>

        <h2 id="year" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A rare advantage: the same financial year</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India&apos;s year runs from 1 April to 31 March, and the standard New Zealand tax year is the same. Your two sets of accounts close on the same day. There is no second closing and no long gap between periods, a problem that most of our European and American clients have.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Use it: one closing calendar, one intercompany balance check, one transfer pricing file for the same 12 months.</p>

        <h2 id="fit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Setups that suit New Zealand companies</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Business</th><th scope="col" className="border border-gray-300 p-3 text-left">What usually works</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Farm technology, fencing, milking and animal health</th><td className="border border-gray-300 p-3">Import and service company near the customer: Punjab, Gujarat, Maharashtra</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software and SaaS</th><td className="border border-gray-300 p-3">Development or support team in Bengaluru, Pune or Hyderabad</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Education and training</th><td className="border border-gray-300 p-3">Marketing company; student recruitment through agents</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Food and wine</th><td className="border border-gray-300 p-3">Importer of record with food safety registration; alcohol has separate rules in each state</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Film, design and tourism</th><td className="border border-gray-300 p-3">Contract with an Indian partner first</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Papers: English, quick, but far away</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Certificate of incorporation and company extract from the <strong>Companies Office</strong>.</li>
          <li>Constitution, if you have one. If not, a short statement saying so, because Indian officers expect to see one.</li>
          <li>Board resolution and passports, certified by a <strong>notary public</strong>. A Justice of the Peace is not enough.</li>
          <li><strong>Apostille</strong> from the Authentication Unit of the Department of Internal Affairs.</li>
          <li>Courier to India. Allow a week, and scan everything first.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Many New Zealand companies have one director and one shareholder. India needs two of each, so choose the second person now.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax on both sides</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India takes at most <strong>15%</strong> on dividends and <strong>10%</strong> on interest, royalties and technical fees. In New Zealand, a company&apos;s dividend from a foreign subsidiary is mostly exempt. The rules for controlled foreign companies leave out active businesses, if passive income is under 5%.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Keep one thing in mind: Indian tax does not create <strong>imputation credits</strong>. When you later pay the profit to New Zealand shareholders, they may be taxed again on it. Family-owned companies feel this most, so plan it with your accountant.</p>

        <h2 id="time" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Time zones and staff</h2>
        <p className="text-gray-600 leading-relaxed mb-4">New Zealand is seven and a half hours ahead of India in summer and six and a half in winter. You share a few hours in your late afternoon. That is good for handing over work each day, and hard for support that has to be live in your morning.</p>

        <p className="text-gray-600 leading-relaxed mb-4">There is no social security agreement, so staff posted from New Zealand pay Indian provident fund on the full salary.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Our setup fee is USD 750 to 1,000, including Indian government fees for share capital up to ₹10 lakh.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Using the New FTA to Enter India?"} description={"Tell us what you sell. We will check the duty, the tax and whether you need a company, on one free call."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "MFAT: New Zealand-India Free Trade Agreement", href: "https://www.mfat.govt.nz/" },
          { label: "New Zealand Companies Office", href: "https://companies-register.companiesoffice.govt.nz/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Using the New FTA to Enter India?"} description={"Tell us what you sell. We will check the duty, the tax and whether you need a company, on one free call."} />
    </main>
  )
}
