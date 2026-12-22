import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/quebec-qst-registration-digital-services"

const toc = [
  { id: "both", label: "GST and QST are charged side by side" },
  { id: "limit", label: "Two C$30,000 limits, counted separately" },
  { id: "how", label: "Specified registration, step by step" },
  { id: "b2b", label: "Quebec business customers" },
  { id: "french", label: "Do not forget the language law" },
  { id: "mistakes", label: "Three common mistakes" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the QST rate?", a: "9.975%, on top of 5% federal GST. Together they make 14.975%." },
  { q: "When does a foreign SaaS company register for QST?", a: "When its taxable digital sales to Quebec consumers pass C$30,000 over 12 months." },
  { q: "Is QST part of our CRA registration?", a: "No. Register separately with Revenu Québec." },
  { q: "Do we charge QST to companies in Quebec?", a: "Not under specified registration, if they give a valid QST number." },
  { q: "Can we recover QST we pay?", a: "Not with specified registration." },
]

const relatedCards = [
  { title: "Canada GST/HST", desc: "5% to 15%, by province.", href: "/canada-gst-hst-registration-digital-services" },
  { title: "British Columbia PST", desc: "7% on software and AI tools.", href: "/british-columbia-pst-registration-saas" },
  { title: "Saskatchewan PST", desc: "6%, with no minimum.", href: "/saskatchewan-pst-registration-saas" },
  { title: "Manitoba RST", desc: "7% on SaaS since January 2026.", href: "/manitoba-rst-registration-saas" },
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "Canada to India", desc: "For Canadian companies opening in India.", href: "/canada-to-india" },
]

export default function QuebecQstRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Quebec QST for Foreign AI, SaaS and Digital Companies"}
        description={"Foreign SaaS and AI sellers register for Quebec QST at 9.975% above C$30,000 of consumer sales. Specified registration, GST on top and quarterly dates."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Quebec QST" }]} />

      <GuideHero
        eyebrow={"Quebec digital tax"}
        title={"Quebec QST for Foreign AI, SaaS and Digital Companies"}
        updated="22 December 2026"
        answer={<>Quebec has its own sales tax, the QST, at 9.975%. A foreign company with no presence there must register with Revenu Québec when its digital sales to Quebec consumers pass C$30,000 in 12 months. The system is called specified registration. It is separate from federal GST/HST, so a seller can need both and then charges a total of 14.975%.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="both" className="text-2xl font-bold text-gray-900 mt-12 mb-4">GST and QST are charged side by side</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Both taxes are worked out on the price before tax. You do not charge QST on the GST.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Plan of C$40 a month, Quebec consumer</th><th scope="col" className="border border-gray-300 p-3 text-left">Amount</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Price</th><td className="border border-gray-300 p-3">C$40.00</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Federal GST, 5%</th><td className="border border-gray-300 p-3">C$2.00</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">QST, 9.975%</th><td className="border border-gray-300 p-3">C$3.99</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Customer pays</th><td className="border border-gray-300 p-3">C$45.99</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The GST goes to the Canada Revenue Agency. The QST goes to Revenu Québec. Two agencies, two numbers, two returns.</p>

        <h2 id="limit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two C$30,000 limits, counted separately</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Federal</th><th scope="col" className="border border-gray-300 p-3 text-left">Quebec</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">What you count</th><td className="border border-gray-300 p-3">Consumers in all of Canada</td><td className="border border-gray-300 p-3">Consumers in Quebec only</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Limit</th><td className="border border-gray-300 p-3">C$30,000 in 12 months</td><td className="border border-gray-300 p-3">C$30,000 in 12 months</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Usual order</th><td className="border border-gray-300 p-3">First</td><td className="border border-gray-300 p-3">Later</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">About one in five Canadians lives in Quebec. So a seller often passes the federal limit first and the Quebec one some months later. Sales through a registered platform do not count.</p>

        <h2 id="how" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Specified registration, step by step</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Add up 12 months of sales to Quebec consumers.</li>
          <li>Use Revenu Québec&apos;s <strong>registration service for suppliers outside Québec</strong>. The ordinary business form is not for this system.</li>
          <li>Receive your QST registration number.</li>
          <li>Charge 9.975% on sales to customers who give no QST number.</li>
          <li>File each quarter. The July to September return, for example, is due on 31 October.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">You cannot claim back QST on your own costs under this system.</p>

        <h2 id="b2b" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Quebec business customers</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A business gives its <strong>QST number</strong>, which is not the same as its federal GST number. A GST number alone does not remove the QST. Add two fields for Canadian customers, or ask for the QST number when the province is Quebec.</p>

        <h2 id="french" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Do not forget the language law</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Tax is not the only Quebec rule for a software company. The Charter of the French Language asks businesses that serve Quebec customers to offer contracts, invoices and commercial information in French. If you add QST lines to an invoice, prepare the French version at the same time: TPS is GST and TVQ is QST.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Take Quebec legal advice on how far this applies to your product.</p>

        <h2 id="mistakes" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Three common mistakes</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Treating Quebec like Ontario.</strong> There is no HST in Quebec, so a 13% or 15% rate is wrong.</li>
          <li><strong>Stopping at the federal registration.</strong> The CRA does not collect QST under the simplified system.</li>
          <li><strong>Rounding to 10%.</strong> The rate is 9.975%. Over thousands of invoices the difference shows.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Growing in Quebec?"} description={"Send us your Quebec consumer sales for 12 months. We will check the limit and handle the QST and GST registrations together."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Revenu Québec", href: "https://www.revenuquebec.ca/en/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Growing in Quebec?"} description={"Send us your Quebec consumer sales for 12 months. We will check the limit and handle the QST and GST registrations together."} />
    </main>
  )
}
