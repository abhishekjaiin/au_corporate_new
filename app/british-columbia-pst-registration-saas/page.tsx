import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/british-columbia-pst-registration-saas"

const toc = [
  { id: "b2b", label: "The surprise: B2B software is taxed" },
  { id: "what", label: "What BC counts as software" },
  { id: "limit", label: "The C$10,000 test" },
  { id: "part", label: "When only some users are in BC" },
  { id: "evidence", label: "Proving a customer is in BC" },
  { id: "file", label: "Returns, platforms and what is on hold" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is SaaS taxable in British Columbia?", a: "Yes. BC treats SaaS as software and charges 7% PST when it is used on a device normally in BC." },
  { q: "Do business customers pay BC PST on software?", a: "Yes, unless they buy it to resell or another exemption applies." },
  { q: "When does a foreign software company register for BC PST?", a: "When sales of software and telecom services to BC customers pass C$10,000 in the last 12 months or are expected to in the next 12." },
  { q: "Our servers are in the US. Does PST still apply?", a: "Yes. The place of the server does not matter. The place of the user's device does." },
  { q: "Is AI software taxed in BC?", a: "Yes, when it is sold as an app, a web tool or API access." },
]

const relatedCards = [
  { title: "Canada GST/HST", desc: "5% to 15%, by province.", href: "/canada-gst-hst-registration-digital-services" },
  { title: "Saskatchewan PST", desc: "6%, with no minimum.", href: "/saskatchewan-pst-registration-saas" },
  { title: "Manitoba RST", desc: "7% on SaaS since January 2026.", href: "/manitoba-rst-registration-saas" },
  { title: "Quebec QST", desc: "9.975%, with its own registration.", href: "/quebec-qst-registration-digital-services" },
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function BritishColumbiaPstRegistrationSaasPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"British Columbia PST on SaaS, AI Tools and Software"}
        description={"BC charges 7% PST on SaaS, APIs, apps and AI tools, for business customers too. Foreign sellers register above C$10,000. Evidence and FIN 443 explained."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "British Columbia PST" }]} />

      <GuideHero
        eyebrow={"British Columbia digital tax"}
        title={"British Columbia PST on SaaS, AI Tools and Software"}
        updated="22 December 2026"
        answer={<>British Columbia (BC) charges 7% PST on software, and that includes SaaS, cloud infrastructure, APIs and apps. It applies when the software is used on a device normally located in BC, wherever your servers are. A seller outside Canada must register once its software sales to BC customers pass, or are expected to pass, C$10,000 in 12 months. Business customers pay the tax too.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="b2b" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The surprise: B2B software is taxed</h2>
        <p className="text-gray-600 leading-relaxed mb-4">PST is a sales tax on the final user, not a VAT. A company that uses your tool is the final user. It cannot send a tax number to avoid the 7%, and it cannot claim the tax back.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">BC customer</th><th scope="col" className="border border-gray-300 p-3 text-left">Charge PST?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Consumer</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company using your SaaS for its own work</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Reseller buying to sell on, with a valid BC PST number</th><td className="border border-gray-300 p-3">No, if you keep the proof</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A federal GST/HST number has no effect on BC PST.</p>

        <h2 id="what" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What BC counts as software</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>SaaS subscriptions and web tools</li>
          <li>Infrastructure sold as a service</li>
          <li>API access</li>
          <li>Mobile and desktop apps</li>
          <li>AI tools delivered in any of these forms</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Streaming and similar online content is taxed as a <strong>telecommunication service</strong>, also at 7%. Count both kinds together for the C$10,000 test.</p>

        <h2 id="limit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The C$10,000 test</h2>
        <p className="text-gray-600 leading-relaxed mb-4">C$10,000 is low. One BC company with 30 seats at C$30 a month passes it: 30 × 30 × 12 = C$10,800.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Look at the past 12 months and at the next 12. If either is above C$10,000, register <strong>before</strong> you make further sales. The count includes business customers.</p>

        <h2 id="part" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When only some users are in BC</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A Toronto company buys 200 seats and 50 users sit in Vancouver. PST is due on the BC share only.</p>

        <p className="text-gray-600 leading-relaxed mb-4">The customer has two ways to deal with this:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>It tells you the BC share and you charge PST on that part.</li>
          <li>It gives you form <strong>FIN 443</strong> and pays the right share of tax to BC itself.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Add a question about BC users to your enterprise order form.</p>

        <h2 id="evidence" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Proving a customer is in BC</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Billing address, IP address and phone area code all help. The BC area codes are 236, 250, 604 and 778. Keep what you relied on. If you charged no PST, you must be able to show why.</p>

        <h2 id="file" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Returns, platforms and what is on hold</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Due date:</strong> the last day of the month after the reporting period. File through eTaxBC.</li>
          <li><strong>Marketplaces:</strong> a platform that collects the payment must collect the PST.</li>
          <li><strong>Planned expansion:</strong> BC announced PST on accounting, engineering, security and similar services from October 2026. That plan is <strong>paused</strong>. The tax on software is not affected.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Selling Software Seats in Vancouver?"} description={"Send us your BC sales, business customers included. We will check the C$10,000 limit and set up registration and returns."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Province of British Columbia: PST", href: "https://www2.gov.bc.ca/gov/content/taxes/sales-taxes/pst" },
          { label: "BC: reporting and paying PST", href: "https://www2.gov.bc.ca/gov/content/taxes/sales-taxes/pst/report-pay" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Selling Software Seats in Vancouver?"} description={"Send us your BC sales, business customers included. We will check the C$10,000 limit and set up registration and returns."} />
    </main>
  )
}
