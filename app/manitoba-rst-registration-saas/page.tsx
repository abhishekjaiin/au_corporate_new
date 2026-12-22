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

const PAGE_URL = "https://www.theaucorp.com/manitoba-rst-registration-saas"

const toc = [
  { id: "new", label: "What changed on 1 January 2026" },
  { id: "moving", label: "Yearly plans that crossed the date" },
  { id: "custom", label: "Custom software is still exempt" },
  { id: "register", label: "Who must register" },
  { id: "filing", label: "How often you file" },
  { id: "users", label: "Customers with users in several provinces" },
  { id: "compare", label: "Manitoba beside its neighbours" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is SaaS taxable in Manitoba?", a: "Yes, at 7% since 1 January 2026. Platforms, infrastructure and cloud storage are covered too." },
  { q: "Do foreign companies have to collect Manitoba RST?", a: "Yes. Resident and non-resident providers of cloud services to Manitoba customers must collect it." },
  { q: "Does the C$30,000 small business exception apply to us?", a: "Generally not, if you are outside the province and have not paid Manitoba RST on your purchases." },
  { q: "Are AI tools covered?", a: "Yes, when customers use them over the internet as a service." },
  { q: "Do Manitoba businesses pay RST on software?", a: "Yes. Only purchases for resale and specific exemptions are left out." },
]

const relatedCards = [
  { title: "Saskatchewan PST", desc: "6%, with no minimum.", href: "/saskatchewan-pst-registration-saas" },
  { title: "British Columbia PST", desc: "7% on software and AI tools.", href: "/british-columbia-pst-registration-saas" },
  { title: "Canada GST/HST", desc: "5% to 15%, by province.", href: "/canada-gst-hst-registration-digital-services" },
  { title: "Quebec QST", desc: "9.975%, with its own registration.", href: "/quebec-qst-registration-digital-services" },
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function ManitobaRstRegistrationSaasPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Manitoba RST on SaaS, Cloud Storage and AI Tools from 2026"}
        description={"Manitoba has charged 7% retail sales tax on SaaS, PaaS, IaaS and cloud storage since 1 January 2026. Who collects, the change-over rule and how to file."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Manitoba RST" }]} />

      <GuideHero
        eyebrow={"Manitoba digital tax"}
        title={"Manitoba RST on SaaS, Cloud Storage and AI Tools from 2026"}
        updated="22 December 2026"
        answer={<>Since 1 January 2026, Manitoba charges 7% retail sales tax (RST) on cloud computing: software, platforms and infrastructure sold as a service. Cloud storage, website hosting and game subscriptions are covered. Sellers inside and outside the province must register and collect it. Business customers pay as well. If you sell SaaS or AI tools in Manitoba and have not changed your billing since 2025, check it now.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="new" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What changed on 1 January 2026</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Before 2026</th><th scope="col" className="border border-gray-300 p-3 text-left">Since 1 January 2026</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software that you download or install</th><td className="border border-gray-300 p-3">Taxable</td><td className="border border-gray-300 p-3">Taxable</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software used in the cloud (SaaS)</th><td className="border border-gray-300 p-3">Not taxed</td><td className="border border-gray-300 p-3"><strong>7%</strong></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Platform or infrastructure as a service</th><td className="border border-gray-300 p-3">Not taxed</td><td className="border border-gray-300 p-3"><strong>7%</strong></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Cloud storage and website hosting</th><td className="border border-gray-300 p-3">Not taxed</td><td className="border border-gray-300 p-3"><strong>7%</strong></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software made for one customer</th><td className="border border-gray-300 p-3">Exempt</td><td className="border border-gray-300 p-3">Exempt</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Many tax tables and older blog posts still say that Manitoba does not tax SaaS.</p>

        <h2 id="moving" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Yearly plans that crossed the date</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A subscription paid <strong>before</strong> 1 January 2026 for a period that also began before that date is not taxed. The next renewal is.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Example: a customer paid on 1 October 2025 for 12 months. No RST on that payment. The renewal on 1 October 2026 carries 7%. If you renewed customers like this during 2026 without adding RST, review those invoices.</p>

        <h2 id="custom" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Custom software is still exempt</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Software designed for one person&apos;s exact needs is exempt, and services tied to exempt software are treated with it. This is the opposite of <Link href="/saskatchewan-pst-registration-saas" className="text-blue-800 font-semibold hover:underline">Saskatchewan</Link>, which taxes custom development.</p>

        <p className="text-gray-600 leading-relaxed mb-4">An AI model trained for one client may qualify. A standard product with settings changed does not. Describe the work clearly in the contract.</p>

        <h2 id="register" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who must register</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Manitoba has a C$30,000 exception for small businesses. It helps local shops that pay RST on what they buy. A company outside the province that has not paid Manitoba RST on its purchases generally cannot use it. Plan on registering from your first taxable sale and confirm your case with Manitoba Finance.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Register on <strong>TAXcess</strong>, the province&apos;s online system. You receive a seven-digit RST number.</p>

        <h2 id="filing" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How often you file</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Average RST a month</th><th scope="col" className="border border-gray-300 p-3 text-left">Return</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">C$5,000 or more</th><td className="border border-gray-300 p-3">Monthly, through TAXcess</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">C$500 to C$4,999</th><td className="border border-gray-300 p-3">Quarterly</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Below C$500</th><td className="border border-gray-300 p-3">Yearly</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">C$500 a month of RST means about C$7,140 of monthly sales. So most smaller foreign sellers file once a year. Show the price and the RST separately on each invoice.</p>

        <h2 id="users" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Customers with users in several provinces</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Charge RST on the share used in Manitoba, by licences or users. A Winnipeg head office with 60 of 100 users in Manitoba pays RST on 60%. For mobile services, the phone&apos;s area code is a guide.</p>

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Manitoba beside its neighbours</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Manitoba</th><th scope="col" className="border border-gray-300 p-3 text-left">Saskatchewan</th><th scope="col" className="border border-gray-300 p-3 text-left">British Columbia</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Rate</th><td className="border border-gray-300 p-3">7%</td><td className="border border-gray-300 p-3">6%</td><td className="border border-gray-300 p-3">7%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Limit for a foreign seller</th><td className="border border-gray-300 p-3">Generally none</td><td className="border border-gray-300 p-3">None</td><td className="border border-gray-300 p-3">C$10,000</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Business customers</th><td className="border border-gray-300 p-3">Pay</td><td className="border border-gray-300 p-3">Pay</td><td className="border border-gray-300 p-3">Pay</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Custom software</th><td className="border border-gray-300 p-3">Exempt</td><td className="border border-gray-300 p-3">Taxed</td><td className="border border-gray-300 p-3">Check the BC rules</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Still Billing Manitoba Without RST?"} description={"Send us your 2026 Manitoba invoices. We will find the ones that needed 7%, then register you and bring the filings up to date."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Manitoba Finance: retail sales tax", href: "https://www.gov.mb.ca/finance/taxation/taxes/retail.html" },
          { label: "Manitoba Finance: tax bulletins", href: "https://www.gov.mb.ca/finance/taxation/bulletins.html" },
          { label: "TAXcess", href: "https://taxcess.gov.mb.ca/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Still Billing Manitoba Without RST?"} description={"Send us your 2026 Manitoba invoices. We will find the ones that needed 7%, then register you and bring the filings up to date."} />
    </main>
  )
}
