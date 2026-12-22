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

const PAGE_URL = "https://www.theaucorp.com/canada-gst-hst-registration-digital-services"

const toc = [
  { id: "rates", label: "The rate depends on the province" },
  { id: "five", label: "One country, five possible registrations" },
  { id: "simple", label: "Simplified or normal registration" },
  { id: "dates", label: "Return dates and currency" },
  { id: "proof", label: "Consumer or business?" },
  { id: "platforms", label: "App stores and marketplaces" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the GST threshold for foreign companies in Canada?", a: "C$30,000 of taxable digital sales to Canadian consumers over any 12-month period." },
  { q: "What rate do we charge a customer in Toronto?", a: "13% HST, because Toronto is in Ontario." },
  { q: "Do we need to register in every province?", a: "No. Federal GST/HST covers the HST provinces. Only Quebec, British Columbia, Saskatchewan and Manitoba have separate registrations." },
  { q: "Do Canadian business customers pay GST on our SaaS?", a: "You do not charge it under the simplified system if they give a GST/HST number. British Columbia, Saskatchewan and Manitoba tax still applies to them." },
  { q: "Does Canada have a Digital Services Tax?", a: "Canada stopped its Digital Services Tax in 2025. GST/HST is a different tax and still applies." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "Quebec QST", desc: "9.975%, with its own registration.", href: "/quebec-qst-registration-digital-services" },
  { title: "British Columbia PST", desc: "7% on software and AI tools.", href: "/british-columbia-pst-registration-saas" },
  { title: "Saskatchewan PST", desc: "6%, with no minimum.", href: "/saskatchewan-pst-registration-saas" },
  { title: "Manitoba RST", desc: "7% on SaaS since January 2026.", href: "/manitoba-rst-registration-saas" },
  { title: "UK VAT", desc: "20%, no limit, and a big change in April 2027.", href: "/uk-vat-registration-saas-digital-services" },
]

export default function CanadaGstHstRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Canada GST/HST for Foreign AI, SaaS and Digital Companies"}
        description={"Foreign SaaS and AI sellers register for Canada GST/HST above C$30,000 of consumer sales. Rates by province, simplified filing and four provincial taxes."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Canada GST/HST" }]} />

      <GuideHero
        eyebrow={"Canada digital tax"}
        title={"Canada GST/HST for Foreign AI, SaaS and Digital Companies"}
        updated="22 December 2026"
        answer={<>A foreign company with no business in Canada must register for GST/HST when its digital sales to Canadian consumers pass C$30,000 in any 12 months. You charge 5% to 15%, depending on the customer&apos;s province. The simplified registration is online, with a quarterly return. This federal registration does not cover Quebec, British Columbia, Saskatchewan or Manitoba, which run their own taxes on top.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="rates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The rate depends on the province</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Customer lives in</th><th scope="col" className="border border-gray-300 p-3 text-left">You charge under the federal system</th><th scope="col" className="border border-gray-300 p-3 text-left">Also check</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ontario</th><td className="border border-gray-300 p-3">13% HST</td><td className="border border-gray-300 p-3">Nothing more</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Nova Scotia</th><td className="border border-gray-300 p-3">14% HST</td><td className="border border-gray-300 p-3">Nothing more</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">New Brunswick, Newfoundland and Labrador, Prince Edward Island</th><td className="border border-gray-300 p-3">15% HST</td><td className="border border-gray-300 p-3">Nothing more</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Alberta, Yukon, Northwest Territories, Nunavut</th><td className="border border-gray-300 p-3">5% GST</td><td className="border border-gray-300 p-3">Nothing more</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Quebec</th><td className="border border-gray-300 p-3">5% GST</td><td className="border border-gray-300 p-3"><Link href="/quebec-qst-registration-digital-services" className="text-blue-800 font-semibold hover:underline">QST 9.975%</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">British Columbia</th><td className="border border-gray-300 p-3">5% GST</td><td className="border border-gray-300 p-3"><Link href="/british-columbia-pst-registration-saas" className="text-blue-800 font-semibold hover:underline">PST 7%</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Saskatchewan</th><td className="border border-gray-300 p-3">5% GST</td><td className="border border-gray-300 p-3"><Link href="/saskatchewan-pst-registration-saas" className="text-blue-800 font-semibold hover:underline">PST 6%</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Manitoba</th><td className="border border-gray-300 p-3">5% GST</td><td className="border border-gray-300 p-3"><Link href="/manitoba-rst-registration-saas" className="text-blue-800 font-semibold hover:underline">RST 7%</Link></td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Nova Scotia went from 15% to 14% on 1 April 2025. Older tax tables still show 15%.</p>

        <h2 id="five" className="text-2xl font-bold text-gray-900 mt-12 mb-4">One country, five possible registrations</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Canada can need up to five separate sign-ups, each with its own limit:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Registration</th><th scope="col" className="border border-gray-300 p-3 text-left">Limit for a foreign digital seller</th><th scope="col" className="border border-gray-300 p-3 text-left">Business customers</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Federal GST/HST</th><td className="border border-gray-300 p-3">C$30,000 of consumer sales in 12 months</td><td className="border border-gray-300 p-3">Not charged with a GST/HST number</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Quebec QST</th><td className="border border-gray-300 p-3">C$30,000 of Quebec consumer sales in 12 months</td><td className="border border-gray-300 p-3">Not charged with a QST number</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">British Columbia PST</th><td className="border border-gray-300 p-3">C$10,000 in 12 months</td><td className="border border-gray-300 p-3">Charged</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Saskatchewan PST</th><td className="border border-gray-300 p-3">None</td><td className="border border-gray-300 p-3">Charged</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Manitoba RST</th><td className="border border-gray-300 p-3">Generally none</td><td className="border border-gray-300 p-3">Charged</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A B2B SaaS company may owe nothing federally and still owe tax in three provinces.</p>

        <h2 id="simple" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Simplified or normal registration</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Simplified</th><th scope="col" className="border border-gray-300 p-3 text-left">Normal</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">For</th><td className="border border-gray-300 p-3">Digital sales to consumers from outside Canada</td><td className="border border-gray-300 p-3">Companies carrying on business in Canada, or that choose it</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Return</th><td className="border border-gray-300 p-3">Quarterly</td><td className="border border-gray-300 p-3">Depends on size</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Claim GST/HST on Canadian costs</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Security deposit</th><td className="border border-gray-300 p-3">Not usual</td><td className="border border-gray-300 p-3">May be asked for</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Choose normal registration only if you have real Canadian costs to claim or business customers who need it.</p>

        <h2 id="dates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Return dates and currency</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Quarter</th><th scope="col" className="border border-gray-300 p-3 text-left">Due</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">January to March</th><td className="border border-gray-300 p-3">30 April</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">April to June</th><td className="border border-gray-300 p-3">31 July</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">July to September</th><td className="border border-gray-300 p-3">31 October</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">October to December</th><td className="border border-gray-300 p-3">31 January</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">You can pay in Canadian dollars. The CRA can also approve US dollars or euros for simplified filers. Apply for that before your first return.</p>

        <h2 id="proof" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Consumer or business?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A customer is treated as a consumer unless it gives a <strong>GST/HST number</strong>. The number has nine digits followed by RT and four digits. You can check it in the CRA&apos;s online registry.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Save the province too. Postal code, billing address and IP address are the usual evidence. Without the province you cannot set the rate.</p>

        <h2 id="platforms" className="text-2xl font-bold text-gray-900 mt-12 mb-4">App stores and marketplaces</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A distribution platform operator is normally responsible for GST/HST on sales it makes for foreign sellers. Leave those sales out of your C$30,000 count and your return. Keep the platform&apos;s statement.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Selling Across Canada?"} description={"Send us your Canadian sales by province and customer type. We will tell you which of the five registrations you need."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Canada Revenue Agency: GST/HST for digital economy businesses", href: "https://www.canada.ca/en/revenue-agency.html" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Selling Across Canada?"} description={"Send us your Canadian sales by province and customer type. We will tell you which of the five registrations you need."} />
    </main>
  )
}
