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

const PAGE_URL = "https://www.theaucorp.com/saudi-arabia-to-india"

const toc = [
  { id: "investor", label: "Three kinds of Saudi investor" },
  { id: "papers", label: "Papers: Arabic to English, then apostille" },
  { id: "tax", label: "A light treaty" },
  { id: "treaty", label: "Investment protection: on its way" },
  { id: "sector", label: "Sectors Saudi investors ask about" },
  { id: "people", label: "Bringing people and money" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Do Saudi documents need Indian Embassy attestation?", a: "No longer. Saudi Arabia has been in the Apostille Convention since 7 December 2022, so an apostille is enough." },
  { q: "What is the Indian tax on dividends to Saudi Arabia?", a: "5% at most under the treaty." },
  { q: "Is there Indian tax on technical fees paid to a Saudi company?", a: "Often not, because the treaty has no such article and the Saudi company has no permanent establishment in India. Get advice for each contract." },
  { q: "Can a Saudi family group invest without an Indian partner?", a: "Yes, in most sectors. A partner is a business choice, except where the law sets an ownership limit." },
  { q: "Can Saudi investors buy farm land in India?", a: "In general no. Food processing, storage and farm technology are open." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Buying an Indian company", desc: "Price rules, checks and forms.", href: "/acquire-indian-company" },
  { title: "Joint venture company", desc: "Control, exits and deadlock.", href: "/joint-venture-company-in-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "UAE to India", desc: "For groups with a Dubai holding.", href: "/uae-to-india" },
  { title: "Saudi VAT for online sellers", desc: "If you sell digital services in the Kingdom.", href: "/saudi-arabia-vat-registration-digital-services" },
]

export default function SaudiArabiaToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Saudi Arabia to India: Company Setup for Saudi Groups and Investors"}
        description={"For Saudi companies and family groups: apostille since 2022, Arabic translations, 5% dividend tax, no technical fee article, funds, IFSC and buying a stake."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Saudi Arabia to India" }]} />

      <GuideHero
        eyebrow={"Saudi Arabia to India"}
        title={"Saudi Arabia to India: Company Setup for Saudi Groups and Investors"}
        updated="22 December 2026"
        answer={<>A Saudi company can own 100% of an Indian company in most sectors, without prior approval. Saudi Arabia joined the Apostille Convention in December 2022, so papers no longer need the Indian Embassy. India&apos;s treaty limits tax to 5% on dividends and 10% on interest and royalties. It has no article on technical service fees, which often means no Indian tax on them if the Saudi company has no presence in India.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="investor" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Three kinds of Saudi investor</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Investor</th><th scope="col" className="border border-gray-300 p-3 text-left">Usual route</th><th scope="col" className="border border-gray-300 p-3 text-left">Main check</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Trading or industrial company</th><td className="border border-gray-300 p-3">Own Indian private limited company</td><td className="border border-gray-300 p-3">Papers, bank account, transfer pricing</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Family group</th><td className="border border-gray-300 p-3">Company or joint venture, often with a known Indian partner</td><td className="border border-gray-300 p-3">Who the real owners are, and exit terms</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Fund or investment company</th><td className="border border-gray-300 p-3">Stake in an Indian company, a fund, or a unit in GIFT City</td><td className="border border-gray-300 p-3">Valuation, sector limits, reporting</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If you are buying into an existing business, start with <Link href="/acquire-indian-company" className="text-blue-800 font-semibold hover:underline">buying an Indian company</Link>. The price has a legal floor and the forms have short deadlines.</p>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Papers: Arabic to English, then apostille</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Commercial Registration</strong> (CR) from the Ministry of Commerce.</li>
          <li>Articles of association, in the current version.</li>
          <li>Resolution of the shareholders or the board to invest in India. Name the person who will sign.</li>
          <li>Translation into English by a licensed translation office.</li>
          <li>Attestation by the Chamber of Commerce or the notary, depending on the paper.</li>
          <li><strong>Apostille.</strong> Since 7 December 2022, this replaces attestation by the Indian Embassy.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Many agents in Riyadh and Jeddah still quote for embassy attestation. Ask for the apostille.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Write names the same way everywhere. &quot;Mohammed&quot;, &quot;Mohammad&quot; and &quot;Muhammad&quot; on three papers can stop an Indian bank account for weeks. Use the passport spelling.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A light treaty</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment to Saudi Arabia</th><th scope="col" className="border border-gray-300 p-3 text-left">Highest Indian tax</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3"><strong>5%</strong></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical service fee</th><td className="border border-gray-300 p-3">No separate article</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Because the treaty is silent on technical fees, they are normally treated as business profit. India taxes that only if the Saudi company has a permanent establishment there. Tax officers sometimes disagree, so keep the contract, the work record and the <Link href="/india-withholding-tax-dtaa-rates" className="text-blue-800 font-semibold hover:underline">tax residence certificate</Link> ready.</p>

        <p className="text-gray-600 leading-relaxed mb-4">On the Saudi side, a company pays zakat, income tax or both, depending on who owns it. The foreign tax credit works differently for each. Ask your Saudi adviser which one applies to the Indian dividend.</p>

        <h2 id="treaty" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Investment protection: on its way</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India and Saudi Arabia completed talks on a new investment treaty in 2026, and the Indian government has approved it. We have not seen confirmation that it is in force. Until then, protect yourself in the contract: arbitration in a neutral place, a clear exit price formula and approval rights on key decisions.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Talks between India and the Gulf Cooperation Council on a trade agreement were opened again in 2026. No date has been set.</p>

        <h2 id="sector" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sectors Saudi investors ask about</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Sector</th><th scope="col" className="border border-gray-300 p-3 text-left">Foreign ownership</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Refining and petrochemicals</th><td className="border border-gray-300 p-3">100% for private companies; lower limit for public sector refineries</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Renewable energy</th><td className="border border-gray-300 p-3">100%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Food processing and cold storage</th><td className="border border-gray-300 p-3">100%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hospitals and pharma</th><td className="border border-gray-300 p-3">Hospitals 100%; buying an existing pharma company above 74% needs approval</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Real estate</th><td className="border border-gray-300 p-3">Development is open; trading in completed property is not</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Multi-brand retail</th><td className="border border-gray-300 p-3">Up to 51%, with approval and conditions</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Farm land</th><td className="border border-gray-300 p-3">Closed in general</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="people" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Bringing people and money</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Transfers.</strong> Send the capital from the investor&apos;s own account. Payments from a relative&apos;s or sister company&apos;s account cause problems with the RBI filing.</li>
          <li><strong>Directors.</strong> One director must live in India. A relative who visits often does not count, unless present 182 days in the year.</li>
          <li><strong>Staff.</strong> No social security agreement is in force. Saudi nationals posted to India pay provident fund on the full salary.</li>
          <li><strong>Weekend.</strong> Saudi offices close on Friday and Saturday, Indian banks on Sunday and some Saturdays. Send transfers on Monday to Wednesday.</li>
          <li><strong>Fee.</strong> USD 750 to 1,000 with us, including Indian government fees for share capital up to ₹10 lakh.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Investing in India from Saudi Arabia?"} description={"Tell us whether you want a new company or a stake in one. We will check limits, tax and papers, and give you a fixed fee."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "Saudi Ministry of Commerce", href: "https://mc.gov.sa/en/" },
          { label: "Embassy of India, Riyadh", href: "https://www.eoiriyadh.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Investing in India from Saudi Arabia?"} description={"Tell us whether you want a new company or a stake in one. We will check limits, tax and papers, and give you a fixed fee."} />
    </main>
  )
}
