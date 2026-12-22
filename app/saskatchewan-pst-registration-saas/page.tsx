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

const PAGE_URL = "https://www.theaucorp.com/saskatchewan-pst-registration-saas"

const toc = [
  { id: "wide", label: "The widest list in Canada" },
  { id: "none", label: "No minimum for outside sellers" },
  { id: "split", label: "Billing address first, then users" },
  { id: "exempt", label: "Who does not pay" },
  { id: "sets", label: "Registering and filing" },
  { id: "selfassess", label: "\"Our customer said it will pay the tax itself\"" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is SaaS taxable in Saskatchewan?", a: "Yes, at 6%. Cloud platforms, data storage, custom development and support are taxable too." },
  { q: "Is there a PST threshold for foreign sellers in Saskatchewan?", a: "No. The small-trader exception does not cover sellers outside the province." },
  { q: "Do businesses in Saskatchewan pay PST on software?", a: "Yes, unless they buy it to resell and give a valid vendor's licence number." },
  { q: "Is PST charged on top of GST?", a: "They are worked out separately on the price before tax: 5% GST, if you must charge it, and 6% PST." },
  { q: "How do we register?", a: "Online through SETS, the province's eTax service." },
]

const relatedCards = [
  { title: "Manitoba RST", desc: "7% on SaaS since January 2026.", href: "/manitoba-rst-registration-saas" },
  { title: "British Columbia PST", desc: "7% on software and AI tools.", href: "/british-columbia-pst-registration-saas" },
  { title: "Canada GST/HST", desc: "5% to 15%, by province.", href: "/canada-gst-hst-registration-digital-services" },
  { title: "Quebec QST", desc: "9.975%, with its own registration.", href: "/quebec-qst-registration-digital-services" },
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function SaskatchewanPstRegistrationSaasPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Saskatchewan PST on SaaS, Cloud and AI Services"}
        description={"Saskatchewan charges 6% PST on SaaS, cloud, custom code, support and training, with no minimum for sellers outside the province. How to register and file."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Saskatchewan PST" }]} />

      <GuideHero
        eyebrow={"Saskatchewan digital tax"}
        title={"Saskatchewan PST on SaaS, Cloud and AI Services"}
        updated="22 December 2026"
        answer={<>Saskatchewan charges 6% PST on computer services, including SaaS, cloud platforms, data storage, custom development and support. Sellers outside the province must be licensed and collect it, and the small-trader exception is not for them. So the duty can start with your first customer. Business customers pay as well. You register through the province&apos;s online system, SETS.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="wide" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The widest list in Canada</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Other provinces tax software. Saskatchewan also taxes much of the work around it.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Service</th><th scope="col" className="border border-gray-300 p-3 text-left">6% PST?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software as a service</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Platform or infrastructure as a service</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Data storage, processing and access</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Website hosting</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Custom software development</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical support and maintenance</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Training on using the software</th><td className="border border-gray-300 p-3">Yes</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If you sell an AI tool with paid onboarding, the onboarding is taxable too. In <Link href="/british-columbia-pst-registration-saas" className="text-blue-800 font-semibold hover:underline">British Columbia</Link> or <Link href="/manitoba-rst-registration-saas" className="text-blue-800 font-semibold hover:underline">Manitoba</Link> the answer for some of these is different.</p>

        <h2 id="none" className="text-2xl font-bold text-gray-900 mt-12 mb-4">No minimum for outside sellers</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Saskatchewan has a small-trader rule for tiny local businesses. The province&apos;s bulletin says it does not apply to non-resident vendors. There is no figure like BC&apos;s C$10,000.</p>

        <p className="text-gray-600 leading-relaxed mb-4">In practice, check your customer list for a single Saskatchewan billing address: Regina, Saskatoon, Moose Jaw or Prince Albert.</p>

        <h2 id="split" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Billing address first, then users</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The billing address normally decides. When a customer has users in more than one province, tax follows the share in Saskatchewan.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Example: a farm equipment company is billed C$2,000 a month for 40 users, and 10 are in Saskatoon. Tax applies to a quarter: C$500 × 6% = C$30 a month. Keep the customer&apos;s written split.</p>

        <h2 id="exempt" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who does not pay</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>A reseller that gives its <strong>vendor&apos;s licence number</strong> and buys to resell. You can check a business in the province&apos;s online registry.</li>
          <li>The federal government.</li>
          <li>First Nations customers with status, for services on reserve.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">An ordinary company, charity or city council pays.</p>

        <h2 id="sets" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Registering and filing</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Apply on <strong>SETS</strong> (Saskatchewan eTax Services) for a vendor&apos;s licence.</li>
          <li>Turn on 6% for Saskatchewan addresses, for both consumers and businesses.</li>
          <li>File monthly, quarterly or yearly. The province sets this by how much tax you collect.</li>
          <li>File on time even when the return is zero. A late return can cost C$50, and unpaid tax a 10% penalty plus interest.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">A marketplace that collects payment for you must itself be licensed and collect the PST.</p>

        <h2 id="selfassess" className="text-2xl font-bold text-gray-900 mt-12 mb-4">&quot;Our customer said it will pay the tax itself&quot;</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A customer that buys from an unlicensed seller is supposed to report the PST. Some do. That does not remove your duty to be licensed, and the province can charge an unlicensed seller tax, penalty and interest after an audit.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"One Customer in Regina or Saskatoon?"} description={"That can be enough. Send us your Saskatchewan invoices and we will confirm what is taxable, register you and file."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Saskatchewan: Provincial Sales Tax and bulletins", href: "https://www.saskatchewan.ca/PST" },
          { label: "Saskatchewan eTax Services (SETS)", href: "https://sets.saskatchewan.ca/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"One Customer in Regina or Saskatoon?"} description={"That can be enough. Send us your Saskatchewan invoices and we will confirm what is taxable, register you and file."} />
    </main>
  )
}
