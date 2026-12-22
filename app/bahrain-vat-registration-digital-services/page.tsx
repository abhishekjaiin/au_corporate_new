import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/bahrain-vat-registration-digital-services"

const toc = [
  { id: "small", label: "A small market with a full duty" },
  { id: "test", label: "Are you caught?" },
  { id: "rep", label: "Registering directly or through a representative" },
  { id: "do", label: "What happens after registration" },
  { id: "rate", label: "From 5% to 10%" },
  { id: "b2b", label: "Selling to banks and companies" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the VAT rate in Bahrain?", a: "10%, since 1 January 2022." },
  { q: "Is there a VAT threshold for foreign companies in Bahrain?", a: "No. A non-resident registers within 30 days of the first taxable sale that the customer does not account for." },
  { q: "Is a tax representative needed in Bahrain?", a: "The NBR guide allows direct registration or a representative. Advisers differ on current practice, so confirm it for your case." },
  { q: "Do we register if all our customers are VAT-registered banks?", a: "No. They use the reverse charge." },
  { q: "Is it worth registering for a few customers?", a: "The law does not give a choice if you sell directly to consumers. If sales are tiny, use a platform or merchant of record that takes on the VAT." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "UAE VAT", desc: "5%, whatever your sales.", href: "/uae-vat-registration-digital-services" },
  { title: "Saudi Arabia VAT", desc: "15%, the highest in the Gulf.", href: "/saudi-arabia-vat-registration-digital-services" },
  { title: "Oman VAT", desc: "5%, with its own e-commerce guide.", href: "/oman-vat-registration-digital-services" },
  { title: "Turkey VAT", desc: "20% and a monthly return.", href: "/turkey-vat-registration-digital-services" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function BahrainVatRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Bahrain VAT for Foreign AI, SaaS and Digital Sellers"}
        description={"Bahrain charges 10% VAT on foreign digital services to consumers. When a non-resident registers with the NBR, the 30-day rule and what a tiny market costs."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Bahrain VAT" }]} />

      <GuideHero
        eyebrow={"Bahrain digital tax"}
        title={"Bahrain VAT for Foreign AI, SaaS and Digital Sellers"}
        updated="22 December 2026"
        answer={<>Bahrain charges 10% VAT on software, AI tools and other online services used there. A foreign seller has no sales limit to wait for. It must register with the National Bureau for Revenue (NBR) within 30 days of its first sale to a customer who is not VAT-registered. A VAT-registered business in Bahrain accounts for the tax itself, so you do not register for those sales.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="small" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A small market with a full duty</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Bahrain has about 1.5 million people. For many AI and SaaS companies it means a few dozen subscribers, yet the duty to register is the same as for thousands.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Look at the numbers before you decide how to sell there:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Yearly consumer sales in Bahrain</th><th scope="col" className="border border-gray-300 p-3 text-left">VAT at 10%</th><th scope="col" className="border border-gray-300 p-3 text-left">Likely choice</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">US$500</th><td className="border border-gray-300 p-3">US$50</td><td className="border border-gray-300 p-3">Sell through an app store or merchant of record, or stop direct sales</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">US$10,000</th><td className="border border-gray-300 p-3">US$1,000</td><td className="border border-gray-300 p-3">Compare filing cost with a merchant of record</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">US$100,000</th><td className="border border-gray-300 p-3">US$10,000</td><td className="border border-gray-300 p-3">Register and file yourself</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Selling and ignoring the tax is not one of the choices. The rule has no small-seller exception.</p>

        <h2 id="test" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Are you caught?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Answer these three questions:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Is the service used in Bahrain? Check the address, card and IP address.</li>
          <li>Is the customer without a Bahrain VAT number?</li>
          <li>Do you sell directly, not through a platform that takes on the VAT?</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Three times yes means you should register.</p>

        <h2 id="rep" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Registering directly or through a representative</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The NBR&apos;s general guide lets a non-resident register directly or through a VAT representative. Several advisers say a representative is needed in practice. A representative must live in Bahrain, be approved by the NBR and share responsibility for the VAT, so there is a fee.</p>

        <p className="text-gray-600 leading-relaxed mb-4">We ask the NBR for the position that applies to your case before you commit to one.</p>

        <h2 id="do" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What happens after registration</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>You receive a VAT account number and set filing periods.</li>
          <li>You charge 10%. On a price of BHD 5.500 with VAT inside, the VAT is BHD 0.500. The dinar has three decimals, which some billing systems get wrong.</li>
          <li>You file online through the NBR portal. The NBR sets whether you file monthly or quarterly and shows each due date.</li>
          <li>You keep sales records and proof of customer location.</li>
        </ul>

        <h2 id="rate" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From 5% to 10%</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Bahrain doubled its VAT from 5% to 10% on 1 January 2022. Old articles and old tax tables still show 5%. Check the rate in your billing tool, above all if you set up all Gulf countries at once.</p>

        <h2 id="b2b" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Selling to banks and companies</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Bahrain is a financial centre, so B2B software sales there are often to banks and fintech firms. Get the customer&apos;s VAT number before the first invoice. Banks often cannot recover all their VAT, so they may ask how you have treated the tax.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"A Few Customers in Bahrain?"} description={"Send us your Bahrain sales. We will tell you whether to register, use a platform or stop direct sales, with the cost of each."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "National Bureau for Revenue, Bahrain", href: "https://www.nbr.gov.bh/" },
          { label: "NBR: VAT guidelines", href: "https://www.nbr.gov.bh/vat_guideline" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"A Few Customers in Bahrain?"} description={"Send us your Bahrain sales. We will tell you whether to register, use a platform or stop direct sales, with the cost of each."} />
    </main>
  )
}
