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

const PAGE_URL = "https://www.theaucorp.com/uk-vat-registration-saas-digital-services"

const toc = [
  { id: "change", label: "The April 2027 change, in one table" },
  { id: "prepare", label: "What to do before April 2027" },
  { id: "digital", label: "Is your product a digital service?" },
  { id: "proof", label: "Two pieces of location evidence" },
  { id: "returns", label: "Registration and returns" },
  { id: "stores", label: "App stores, Northern Ireland and the EU" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is there a VAT threshold for overseas companies in the UK?", a: "No. The £90,000 limit is for businesses established in the UK. An overseas seller registers from its first taxable UK sale." },
  { q: "Does a US SaaS company need UK VAT registration?", a: "Yes, if it sells to UK consumers from its own website. If every UK customer is a business, not today, but check again before April 2027." },
  { q: "What changes for UK reverse charge in April 2027?", a: "The reverse charge will apply only when the UK customer is VAT-registered. For other UK businesses, the overseas supplier will charge and pay the VAT." },
  { q: "Is the April 2027 change final?", a: "It was announced at Budget 2026 and explained by HMRC in Brief 17 of 2026. It is subject to Parliament passing the law." },
  { q: "Does UK VAT registration cover sales in Ireland or France?", a: "No. Those are EU sales. Use the One Stop Shop." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "EU VAT and OSS", desc: "One return for 27 countries.", href: "/eu-vat-oss-registration-non-eu-saas" },
  { title: "Australia GST", desc: "10% above A$75,000.", href: "/australia-gst-registration-digital-services" },
  { title: "Canada GST/HST", desc: "5% to 15%, by province.", href: "/canada-gst-hst-registration-digital-services" },
  { title: "UAE VAT", desc: "5%, whatever your sales.", href: "/uae-vat-registration-digital-services" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function UkVatRegistrationSaasDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"UK VAT for Overseas SaaS, AI and Digital Services Companies"}
        description={"Overseas SaaS and AI sellers owe 20% UK VAT from the first consumer sale. From April 2027 the reverse charge narrows to VAT-registered customers. What to do."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "UK VAT" }]} />

      <GuideHero
        eyebrow={"UK digital tax"}
        title={"UK VAT for Overseas SaaS, AI and Digital Services Companies"}
        updated="22 December 2026"
        answer={<>An overseas company that sells digital services to UK consumers must register for UK VAT from its first taxable sale. There is no £90,000 limit for sellers with no UK base. The rate is 20%. Today, UK business customers account for the VAT themselves. From 1 April 2027, that will apply only if the customer is VAT-registered. For other UK businesses, you will have to charge the VAT. The change is announced and still has to pass through Parliament.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="change" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The April 2027 change, in one table</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your UK customer</th><th scope="col" className="border border-gray-300 p-3 text-left">Until 31 March 2027</th><th scope="col" className="border border-gray-300 p-3 text-left">From 1 April 2027 (announced)</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Consumer</th><td className="border border-gray-300 p-3">You charge 20%</td><td className="border border-gray-300 p-3">You charge 20%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Business with a VAT number</th><td className="border border-gray-300 p-3">Customer accounts for it</td><td className="border border-gray-300 p-3">Customer accounts for it</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Business with no VAT number</th><td className="border border-gray-300 p-3">Customer&apos;s reverse charge; you do not charge</td><td className="border border-gray-300 p-3"><strong>You charge 20%</strong></td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Many small UK companies, freelancers and start-ups are not VAT-registered. If you sell B2B software to them and have never registered in the UK, this may be the first time you have to.</p>

        <h2 id="prepare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to do before April 2027</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>List your UK business customers and mark those with no VAT number.</li>
          <li>Ask for VAT numbers now, and check them on the government&apos;s online checker.</li>
          <li>Estimate the 20% on the rest. Decide whether you add it or absorb it.</li>
          <li>If you are not registered, plan the application early in 2027.</li>
          <li>Change invoices, checkout and contracts that say &quot;reverse charge&quot; for every UK business.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">HMRC says a VAT number will become the only check you need. Until then, you can still accept other proof that a customer is in business.</p>

        <h2 id="digital" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Is your product a digital service?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">HMRC looks for automatic delivery with little or no human help.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Product</th><th scope="col" className="border border-gray-300 p-3 text-left">Digital service?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software or AI subscription</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">PDF sent automatically after payment</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Recorded online course</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Course with support from a live tutor</th><td className="border border-gray-300 p-3">No</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Live webinar</th><td className="border border-gray-300 p-3">No</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">PDF emailed by a person</th><td className="border border-gray-300 p-3">No</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Services outside this list may still be taxed under other rules, so do not stop at &quot;no&quot;.</p>

        <h2 id="proof" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two pieces of location evidence</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Keep two pieces that do not conflict, such as billing address, IP address, bank details or the country code of the SIM card. If the customer gives no VAT number, treat it as a consumer unless you hold other proof of business.</p>

        <h2 id="returns" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Registration and returns</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Register online with HMRC. Company documents and the date of the first UK sale are needed.</li>
          <li>Returns are usually quarterly. The return and the payment are due <strong>one month and seven days</strong> after the period.</li>
          <li>Keep digital records and file with software that works with Making Tax Digital.</li>
          <li>File even when nothing is due.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">On a £24 price with VAT inside, £4 is VAT and £20 is yours.</p>

        <h2 id="stores" className="text-2xl font-bold text-gray-900 mt-12 mb-4">App stores, Northern Ireland and the EU</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Marketplaces.</strong> If a consumer buys through a digital platform, the platform accounts for the VAT.</li>
          <li><strong>Northern Ireland.</strong> For digital services it follows UK VAT, like the rest of the UK.</li>
          <li><strong>EU customers.</strong> UK VAT does not cover them. You need <Link href="/eu-vat-oss-registration-non-eu-saas" className="text-blue-800 font-semibold hover:underline">the EU One Stop Shop</Link> as well. This surprises many US and Asian sellers.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Selling to Small UK Businesses?"} description={"Send us a list of your UK customers by type. We will show you who becomes taxable in April 2027 and plan your registration."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "HMRC: VAT rules for supplies of digital services to consumers", href: "https://www.gov.uk/guidance/the-vat-rules-if-you-supply-digital-services-to-private-consumers" },
          { label: "HMRC Brief 17 (2026): reverse charge on services from abroad", href: "https://www.gov.uk/government/publications/revenue-and-customs-brief-17-2026-vat-reverse-charge-on-services-received-from-abroad" },
          { label: "GOV.UK: VAT returns and deadlines", href: "https://www.gov.uk/submit-vat-return" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Selling to Small UK Businesses?"} description={"Send us a list of your UK customers by type. We will show you who becomes taxable in April 2027 and plan your registration."} />
    </main>
  )
}
