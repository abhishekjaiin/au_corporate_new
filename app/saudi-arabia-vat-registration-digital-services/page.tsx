import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/saudi-arabia-vat-registration-digital-services"

const toc = [
  { id: "cost", label: "Why 15% needs a pricing decision" },
  { id: "platform", label: "New platform rule from January 2026" },
  { id: "who", label: "Who triggers registration" },
  { id: "steps", label: "Registering with ZATCA" },
  { id: "invoice", label: "Do the e-invoicing rules apply?" },
  { id: "withholding", label: "A second Saudi tax: withholding" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the VAT rate in Saudi Arabia?", a: "15%, since July 2020." },
  { q: "Is there a VAT threshold for non-residents in Saudi Arabia?", a: "No. A non-resident who must collect VAT registers whatever the value of its sales." },
  { q: "Do we register if we sell only to Saudi companies?", a: "Not if they are all VAT-registered, because they apply the reverse charge. One sale to an unregistered business changes that." },
  { q: "Who pays VAT on Saudi app store sales?", a: "Since 1 January 2026, the platform is treated as the seller when it acts for a non-resident supplier." },
  { q: "Can one registration cover Saudi Arabia and the UAE?", a: "No. Each Gulf country has its own registration and return." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "UAE VAT", desc: "5%, whatever your sales.", href: "/uae-vat-registration-digital-services" },
  { title: "Bahrain VAT", desc: "10% on consumer sales.", href: "/bahrain-vat-registration-digital-services" },
  { title: "Oman VAT", desc: "5%, with its own e-commerce guide.", href: "/oman-vat-registration-digital-services" },
  { title: "Saudi Arabia to India", desc: "For Saudi investors in India.", href: "/saudi-arabia-to-india" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function SaudiArabiaVatRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Saudi Arabia VAT for Foreign AI, SaaS and App Companies"}
        description={"Saudi Arabia charges 15% VAT on foreign digital services from the first consumer sale. ZATCA registration, 2026 platform rules, B2B sales and price effect."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Saudi Arabia VAT" }]} />

      <GuideHero
        eyebrow={"Saudi Arabia digital tax"}
        title={"Saudi Arabia VAT for Foreign AI, SaaS and App Companies"}
        updated="22 December 2026"
        answer={<>Saudi Arabia charges 15% VAT on online services bought by customers in the Kingdom. A foreign seller must register with the tax authority, ZATCA, as soon as it sells to a customer who is not VAT-registered, whatever the amount. VAT-registered customers account for the tax themselves. Since 1 January 2026, an online platform that sells for a non-resident supplier is treated as the seller and pays the VAT.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="cost" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why 15% needs a pricing decision</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Saudi Arabia has the highest VAT in the Gulf, three times the UAE rate. If you show one Gulf price with tax inside, your income changes by country:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Plan at US$23 a month, tax inside</th><th scope="col" className="border border-gray-300 p-3 text-left">VAT</th><th scope="col" className="border border-gray-300 p-3 text-left">You keep</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Saudi Arabia, 15%</th><td className="border border-gray-300 p-3">US$3.00</td><td className="border border-gray-300 p-3">US$20.00</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bahrain, 10%</th><td className="border border-gray-300 p-3">US$2.09</td><td className="border border-gray-300 p-3">US$20.91</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UAE or Oman, 5%</th><td className="border border-gray-300 p-3">US$1.10</td><td className="border border-gray-300 p-3">US$21.90</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Decide before you register: add tax on top, or set a separate Saudi price.</p>

        <h2 id="platform" className="text-2xl font-bold text-gray-900 mt-12 mb-4">New platform rule from January 2026</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The amended VAT regulations treat an electronic marketplace as buying the service from the non-resident seller and selling it to the customer. The marketplace then charges the 15%.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Sold only through a large app store:</strong> the store should be handling it. Get this in writing.</li>
          <li><strong>Sold on your own site:</strong> nothing changes. You register and pay.</li>
          <li><strong>Both:</strong> report only your own channel and keep the store&apos;s monthly statements.</li>
        </ul>

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who triggers registration</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Customer</th><th scope="col" className="border border-gray-300 p-3 text-left">Does it trigger your registration?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Saudi consumer</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Saudi business with no VAT registration</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Saudi business with a 15-digit VAT number</th><td className="border border-gray-300 p-3">No; the reverse charge applies</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Government body</th><td className="border border-gray-300 p-3">Check its VAT status first</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A company that sells only to VAT-registered Saudi businesses has no registration duty for those sales. Keep each VAT number and check it on ZATCA&apos;s site.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Registering with ZATCA</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Fix the date of your first sale to a non-registered customer.</li>
          <li>Apply without delay. The usual period for registering is 30 days.</li>
          <li>Prepare company papers, a signatory and bank details. Arabic translations may be asked for.</li>
          <li>Ask whether you need a tax representative in the Kingdom. The practice for non-residents has changed over time, so get the current position before you file.</li>
          <li>Charge 15% and file each period, monthly or quarterly depending on size.</li>
        </ol>

        <h2 id="invoice" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Do the e-invoicing rules apply?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Saudi e-invoicing (Fatoora) is made for sellers resident in the Kingdom. A non-resident with no establishment there is generally outside it. If you open a Saudi branch or company, it applies, and your billing system will need changes.</p>

        <h2 id="withholding" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A second Saudi tax: withholding</h2>
        <p className="text-gray-600 leading-relaxed mb-4">When a Saudi company pays a foreign supplier, it may hold back <strong>withholding tax</strong> from the payment. This is separate from VAT and is common on B2B software and service contracts. The rate depends on the type of payment and the treaty with your country. Read the contract: a clause that makes you bear all taxes can reduce what you receive.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Selling to Customers in Saudi Arabia?"} description={"Tell us your channels and customer types. We will split what the platform pays from what you owe, and handle the ZATCA registration."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Zakat, Tax and Customs Authority (ZATCA)", href: "https://zatca.gov.sa/en/Pages/default.aspx" },
          { label: "ZATCA: VAT", href: "https://zatca.gov.sa/en/RulesRegulations/VAT/Pages/default.aspx" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Selling to Customers in Saudi Arabia?"} description={"Tell us your channels and customer types. We will split what the platform pays from what you owe, and handle the ZATCA registration."} />
    </main>
  )
}
