import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/singapore-gst-registration-overseas-vendor"

const toc = [
  { id: "tests", label: "The two tests, with examples" },
  { id: "deadline", label: "The 30-day deadline" },
  { id: "b2c", label: "\"B2C\" is wider than it sounds" },
  { id: "scope", label: "Digital and human services are both in" },
  { id: "where", label: "Deciding that a customer is in Singapore" },
  { id: "regime", label: "What the pay-only scheme means" },
  { id: "market", label: "Marketplaces and app stores" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the GST threshold for overseas vendors in Singapore?", a: "Worldwide sales above S$1 million and sales to Singapore customers without GST registration above S$100,000. Both must be met." },
  { q: "What is the GST rate in Singapore in 2026?", a: "9%, since 1 January 2024." },
  { q: "Can we register voluntarily?", a: "It may be possible with conditions. For most sellers below the limits it adds work with little benefit, because costs cannot be claimed under the pay-only scheme." },
  { q: "Do we need a Singapore company or local agent?", a: "No Singapore company is needed. Registration is done online with IRAS." },
  { q: "Do we charge GST to a Singapore company?", a: "Yes, if it is not GST-registered. If it gives a valid GST registration number, no." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "Australia GST", desc: "10% above A$75,000.", href: "/australia-gst-registration-digital-services" },
  { title: "Japan consumption tax", desc: "10%, with new platform rules.", href: "/japan-consumption-tax-registration-saas" },
  { title: "South Korea VAT", desc: "10% from the first consumer sale.", href: "/korea-vat-registration-digital-services" },
  { title: "Singapore to India", desc: "For Singapore companies opening in India.", href: "/singapore-to-india" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function SingaporeGstRegistrationOverseasVendorPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Singapore GST for Overseas AI, SaaS and Remote Service Sellers"}
        description={"Overseas SaaS and AI sellers register for 9% Singapore GST only if two sales tests are met. Tests, 30-day deadline, B2C meaning and quarterly returns."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Singapore GST" }]} />

      <GuideHero
        eyebrow={"Singapore digital tax"}
        title={"Singapore GST for Overseas AI, SaaS and Remote Service Sellers"}
        updated="22 December 2026"
        answer={<>An overseas seller must register for Singapore GST only when two tests are both met: worldwide sales above S$1 million, and sales of remote services and low-value goods to Singapore customers without GST registration above S$100,000. The rate is 9%. The system is called Overseas Vendor Registration (OVR). It is a simple, pay-only scheme with quarterly returns due one month after each quarter.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="tests" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The two tests, with examples</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Company</th><th scope="col" className="border border-gray-300 p-3 text-left">Worldwide sales</th><th scope="col" className="border border-gray-300 p-3 text-left">Sales to non-GST customers in Singapore</th><th scope="col" className="border border-gray-300 p-3 text-left">Register?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">AI photo app</th><td className="border border-gray-300 p-3">S$900,000</td><td className="border border-gray-300 p-3">S$300,000</td><td className="border border-gray-300 p-3">No, below S$1 million</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">SaaS company</th><td className="border border-gray-300 p-3">S$40 million</td><td className="border border-gray-300 p-3">S$70,000</td><td className="border border-gray-300 p-3">No, below S$100,000</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">AI video tool</th><td className="border border-gray-300 p-3">S$6 million</td><td className="border border-gray-300 p-3">S$150,000</td><td className="border border-gray-300 p-3"><strong>Yes</strong></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Enterprise software</th><td className="border border-gray-300 p-3">S$60 million</td><td className="border border-gray-300 p-3">S$20,000, plus S$5 million to GST-registered firms</td><td className="border border-gray-300 p-3">No</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Run the tests two ways:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Looking back:</strong> your totals for the calendar year, January to December.</li>
          <li><strong>Looking ahead:</strong> what you reasonably expect in the next 12 months.</li>
        </ul>

        <h2 id="deadline" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The 30-day deadline</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Tell IRAS within <strong>30 days</strong>. For the look-back test, count from 31 December, so the last day is 30 January. For the look-ahead test, count from the day you made the forecast.</p>

        <p className="text-gray-600 leading-relaxed mb-4">January is when most sellers find out. Put a reminder in your calendar for the first working week of the year.</p>

        <h2 id="b2c" className="text-2xl font-bold text-gray-900 mt-12 mb-4">&quot;B2C&quot; is wider than it sounds</h2>
        <p className="text-gray-600 leading-relaxed mb-4">In Singapore, B2C means any customer that is <strong>not GST-registered</strong>. That includes small companies, clubs and freelancers, not only private people.</p>

        <p className="text-gray-600 leading-relaxed mb-4">So ask for a GST registration number, not just &quot;are you a business?&quot;. Keep the number in your records, even if you do not print it on an invoice.</p>

        <h2 id="scope" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Digital and human services are both in</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Since 1 January 2023 the rules cover <strong>all remote services</strong>, not only automatic ones. Live online coaching, remote consulting and support plans count too, when they can be done from anywhere. That is different from the UK and most of the EU.</p>

        <h2 id="where" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Deciding that a customer is in Singapore</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Use two pieces of evidence that agree, such as billing address, payment card country and IP address. If you cannot get two that agree, IRAS sets out what to do. Record your method once and use it for every sale.</p>

        <h2 id="regime" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the pay-only scheme means</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Topic</th><th scope="col" className="border border-gray-300 p-3 text-left">Rule</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Return</th><td className="border border-gray-300 p-3">Quarterly, online, with only a few boxes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Due</th><td className="border border-gray-300 p-3">Within one month of the end of the quarter</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST on your own costs in Singapore</th><td className="border border-gray-300 p-3">Cannot be claimed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Invoice format</th><td className="border border-gray-300 p-3">No special format; keep your usual one</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Records</th><td className="border border-gray-300 p-3">At least five years</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank transfer from abroad</th><td className="border border-gray-300 p-3">Send it at least a week early</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">On a price of S$21.80 with GST inside, the GST is S$1.80.</p>

        <h2 id="market" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Marketplaces and app stores</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A marketplace operator can be treated as the seller of your services and pay the GST. Agree in writing who reports each sale. If both of you charge GST on the same sale, IRAS expects it to be corrected.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Need to Run Singapore's Two Tests?"} description={"Send us your worldwide sales and your Singapore sales by customer type. We will run both tests and register you if you need it."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "IRAS: GST and digital economy, overseas businesses", href: "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-and-digital-economy" },
          { label: "IRAS", href: "https://www.iras.gov.sg/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Need to Run Singapore's Two Tests?"} description={"Send us your worldwide sales and your Singapore sales by customer type. We will run both tests and register you if you need it."} />
    </main>
  )
}
