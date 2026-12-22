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

const PAGE_URL = "https://www.theaucorp.com/uae-vat-registration-digital-services"

const toc = [
  { id: "threshold", label: "The AED 375,000 mistake" },
  { id: "dubai", label: "Dubai, free zones and the seven emirates" },
  { id: "register", label: "How to register" },
  { id: "filing", label: "Returns and payment" },
  { id: "b2b", label: "B2B sales without a TRN" },
  { id: "gulf", label: "UAE registration does not cover the rest of the Gulf" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Do foreign SaaS companies pay VAT in Dubai?", a: "Yes, 5% on sales to consumers and to businesses without a VAT number. Registration is with the Federal Tax Authority and covers all emirates." },
  { q: "Is there a VAT threshold for non-residents in the UAE?", a: "No. A non-resident registers whatever the amount, unless another person in the UAE is responsible for the VAT." },
  { q: "How long does UAE VAT registration take?", a: "The Federal Tax Authority lists 20 business days for a complete application. Questions about papers add time." },
  { q: "Do we need a UAE company or office?", a: "No. A foreign company can register as a non-resident. Ask before you apply whether you should also appoint a tax agent." },
  { q: "Does this mean we owe UAE corporate tax too?", a: "Not by itself. Corporate tax depends on having a presence in the UAE or income treated as arising there. It is a separate check." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "Saudi Arabia VAT", desc: "15%, the highest in the Gulf.", href: "/saudi-arabia-vat-registration-digital-services" },
  { title: "Oman VAT", desc: "5%, with its own e-commerce guide.", href: "/oman-vat-registration-digital-services" },
  { title: "Bahrain VAT", desc: "10% on consumer sales.", href: "/bahrain-vat-registration-digital-services" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
  { title: "UAE to India", desc: "For UAE companies opening in India.", href: "/uae-to-india" },
]

export default function UaeVatRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"UAE VAT for Foreign AI, SaaS and Digital Service Companies"}
        description={"A foreign SaaS or AI company selling to consumers in Dubai or elsewhere in the UAE must register for 5% VAT, whatever its sales. Steps, dates and B2B rules."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "UAE VAT" }]} />

      <GuideHero
        eyebrow={"UAE digital tax"}
        title={"UAE VAT for Foreign AI, SaaS and Digital Service Companies"}
        updated="22 December 2026"
        answer={<>A foreign company that sells software, AI tools or other online services to customers in Dubai or anywhere in the UAE must register for VAT if nobody in the UAE is responsible for paying it. In practice that means sales to consumers and to businesses with no VAT number. The amount does not matter: the AED 375,000 limit is only for UAE residents. The rate is 5%. VAT-registered customers account for the tax themselves.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="threshold" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The AED 375,000 mistake</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Search for &quot;UAE VAT threshold&quot; and you will see AED 375,000. That number does not help a foreign seller.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Seller</th><th scope="col" className="border border-gray-300 p-3 text-left">When to register</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UAE company</th><td className="border border-gray-300 p-3">Taxable sales above AED 375,000</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign company selling only to VAT-registered UAE businesses</th><td className="border border-gray-300 p-3">Not needed for those sales</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign company selling to consumers</th><td className="border border-gray-300 p-3">From the first sale, any amount</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Some sellers wait for the limit and build up years of unpaid VAT. At 5% the tax itself is small. The penalties are the larger cost.</p>

        <h2 id="dubai" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Dubai, free zones and the seven emirates</h2>
        <p className="text-gray-600 leading-relaxed mb-4">VAT is a federal tax, so one registration covers Dubai, Abu Dhabi, Sharjah and the other emirates. There is no separate Dubai VAT.</p>

        <p className="text-gray-600 leading-relaxed mb-4">A customer in a free zone is normally treated like any other UAE customer for online services. Special treatment for some free zones is mostly about goods. Ask for the customer&apos;s Tax Registration Number (TRN), which has 15 digits.</p>

        <h2 id="register" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to register</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Open an account on <strong>EmaraTax</strong>, the Federal Tax Authority&apos;s portal.</li>
          <li>Choose VAT registration and mark the company as non-resident.</li>
          <li>Upload the certificate of incorporation, the passport of the authorised signatory and proof of authority. Papers may need a translation.</li>
          <li>Give the date and value of your first UAE sales.</li>
          <li>Answer any questions. The authority lists 20 business days for a complete application. There is no fee.</li>
        </ol>

        <h2 id="filing" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Returns and payment</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>The return and the payment are due <strong>28 days after the period ends</strong>. Your registration shows your periods, usually quarterly.</li>
          <li>The return shows sales by emirate, so save the customer&apos;s emirate at checkout. It is easy to add now and hard to rebuild later.</li>
          <li>Money must arrive by the due date. Leave time for an international transfer.</li>
          <li>File a nil return if you had no sales.</li>
        </ul>

        <h2 id="b2b" className="text-2xl font-bold text-gray-900 mt-12 mb-4">B2B sales without a TRN</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A UAE start-up may be a real business and still have no VAT registration. It then cannot apply the reverse charge, and you owe the 5%. Set your system so that &quot;no TRN&quot; means &quot;charge VAT&quot;.</p>

        <h2 id="gulf" className="text-2xl font-bold text-gray-900 mt-12 mb-4">UAE registration does not cover the rest of the Gulf</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Country</th><th scope="col" className="border border-gray-300 p-3 text-left">VAT</th><th scope="col" className="border border-gray-300 p-3 text-left">Guide</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UAE</th><td className="border border-gray-300 p-3">5%</td><td className="border border-gray-300 p-3">This page</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Saudi Arabia</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3"><Link href="/saudi-arabia-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Saudi Arabia VAT</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bahrain</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3"><Link href="/bahrain-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Bahrain VAT</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Oman</th><td className="border border-gray-300 p-3">5%</td><td className="border border-gray-300 p-3"><Link href="/oman-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Oman VAT</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Qatar and Kuwait</th><td className="border border-gray-300 p-3">No VAT in force yet</td><td className="border border-gray-300 p-3">Check each year</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Each has its own portal, number and return. There is no Gulf version of the EU One Stop Shop.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Have Users in Dubai or Abu Dhabi?"} description={"Tell us your first UAE sale date and total sales so far. We will work out the VAT due and register you with the Federal Tax Authority."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Federal Tax Authority: VAT registration", href: "https://tax.gov.ae/en/services/vat.registration.aspx" },
          { label: "Federal Tax Authority: VAT return", href: "https://tax.gov.ae/en/services/vat.return.aspx" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Have Users in Dubai or Abu Dhabi?"} description={"Tell us your first UAE sale date and total sales so far. We will work out the VAT due and register you with the Federal Tax Authority."} />
    </main>
  )
}
