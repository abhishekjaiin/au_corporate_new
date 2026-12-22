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

const PAGE_URL = "https://www.theaucorp.com/oman-vat-registration-digital-services"

const toc = [
  { id: "guide", label: "What the official guide says" },
  { id: "use", label: "Oman taxes the place of real use" },
  { id: "goods", label: "Services and goods are treated differently" },
  { id: "steps", label: "From first sale to first return" },
  { id: "compare", label: "Oman or UAE: the same rate, separate duties" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Do foreign companies pay VAT in Oman?", a: "Yes, 5% on taxable services sold to consumers there. The seller registers, charges it and pays it." },
  { q: "Is there a minimum sales level?", a: "Not for a non-resident that must collect VAT. The Oman Tax Authority says it registers regardless of value." },
  { q: "Do we need to register if we only sell to Omani companies?", a: "Not if they are VAT-registered and account for the tax. If one is not registered, the answer changes." },
  { q: "Does Oman tax AI subscriptions?", a: "Yes, as an electronically supplied service, if the customer uses it in Oman." },
  { q: "Does Oman have the same rules as the UAE?", a: "They are close, because both follow the Gulf VAT agreement. Registration, forms and practice are separate." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "UAE VAT", desc: "5%, whatever your sales.", href: "/uae-vat-registration-digital-services" },
  { title: "Saudi Arabia VAT", desc: "15%, the highest in the Gulf.", href: "/saudi-arabia-vat-registration-digital-services" },
  { title: "Bahrain VAT", desc: "10% on consumer sales.", href: "/bahrain-vat-registration-digital-services" },
  { title: "Turkey VAT", desc: "20% and a monthly return.", href: "/turkey-vat-registration-digital-services" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function OmanVatRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Oman VAT for Foreign AI, SaaS and Online Service Companies"}
        description={"Foreign SaaS and AI sellers must register for 5% Oman VAT when they sell to consumers. What the Oman Tax Authority's e-commerce guide says, step by step."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Oman VAT" }]} />

      <GuideHero
        eyebrow={"Oman digital tax"}
        title={"Oman VAT for Foreign AI, SaaS and Online Service Companies"}
        updated="22 December 2026"
        answer={<>Oman charges 5% VAT on electronic services used in the Sultanate. The Oman Tax Authority&apos;s e-commerce guide says a foreign seller must register whatever the value of its sales if it has to collect the VAT. That is the case when it sells to private consumers. If every customer in Oman is VAT-registered and accounts for the tax itself, the foreign seller does not register.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="guide" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the official guide says</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Oman is one of the few countries in the region with a tax guide written for online sellers. Its main points for a foreign seller are:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Question</th><th scope="col" className="border border-gray-300 p-3 text-left">The guide&apos;s answer</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Does the normal sales limit apply to us?</th><td className="border border-gray-300 p-3">No. A non-resident registers whatever the value</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Do consumers report the VAT?</th><td className="border border-gray-300 p-3">No. The reverse charge does not reach private consumers</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Do we register for sales only to VAT-registered businesses?</th><td className="border border-gray-300 p-3">No</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Do software and digital content count as services?</th><td className="border border-gray-300 p-3">Yes, as electronically supplied services</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">What is the rate?</th><td className="border border-gray-300 p-3">5%, unless an exception applies</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="use" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Oman taxes the place of real use</h2>
        <p className="text-gray-600 leading-relaxed mb-4">For electronic services, Oman looks at where the customer <strong>actually uses and enjoys</strong> the service. Signs include the billing address, the IP address and the country of the SIM card or bank.</p>

        <p className="text-gray-600 leading-relaxed mb-4">This matters for people who move. A worker living in Muscat with an Indian bank card may still use your service in Oman. Do not rely on the card alone.</p>

        <h2 id="goods" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Services and goods are treated differently</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Some sellers offer both, for example an AI design tool and printed products.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Digital services:</strong> you register and charge 5%.</li>
          <li><strong>Goods shipped from abroad:</strong> the VAT is collected when they enter Oman, as an import. You do not add it to the sale.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Bill them on separate lines so the wrong VAT is not charged twice.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From first sale to first return</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Confirm that you have consumer customers in Oman and note the first sale date.</li>
          <li>Gather company papers and a signatory&apos;s details.</li>
          <li>Apply through the Oman Tax Authority&apos;s portal, using the procedure for non-residents.</li>
          <li>Ask whether you need a responsible person or tax agent in Oman. We check this before you apply.</li>
          <li>Update checkout to add 5% for customers without a VAT number.</li>
          <li>File and pay for each period shown in your account, even if it is zero.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">On a price of OMR 10.500 with VAT inside, the VAT is OMR 0.500.</p>

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Oman or UAE: the same rate, separate duties</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Both charge 5%, so companies often add Oman to their UAE registration. That does not work. Oman has its own number, portal and return, and sales in Muscat do not belong in a UAE return. Read <Link href="/uae-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">UAE VAT</Link> for the other side.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Have Subscribers in Oman?"} description={"Tell us who they are and when you started. We will check whether you must register and handle the application and returns."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Oman Tax Authority", href: "https://tms.taxoman.gov.om/portal/web/taxportal" },
          { label: "Oman Tax Authority: VAT guide on electronic commerce (PDF)", href: "https://tms.taxoman.gov.om/portal/documents/20126/1414820/VAT+Taxpayer+Guide+(Electronic+Commerce).pdf/70d52b04-4177-2fe8-2d1c-836d6d831466?t=1733169614944" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Have Subscribers in Oman?"} description={"Tell us who they are and when you started. We will check whether you must register and handle the application and returns."} />
    </main>
  )
}
