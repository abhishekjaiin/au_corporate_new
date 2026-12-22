import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/turkey-vat-registration-digital-services"

const toc = [
  { id: "two", label: "Two taxes with similar names" },
  { id: "register", label: "The special registration" },
  { id: "monthly", label: "A monthly return, not a quarterly one" },
  { id: "lira", label: "Currency, price and refunds" },
  { id: "b2b", label: "Business customers" },
  { id: "risk", label: "What happens if you ignore it" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the VAT rate on digital services in Turkey?", a: "20%. It was 18% until July 2023, so check old settings in your billing tool." },
  { q: "Is there a VAT threshold for foreign companies in Turkey?", a: "No. It starts with the first sale to a consumer in Turkey." },
  { q: "How often do we file in Turkey?", a: "Every month, using VAT Return No. 3." },
  { q: "Does a small SaaS company pay Turkey's Digital Services Tax?", a: "Normally not. It applies to groups with at least €750 million in global and TRY 20 million in Turkish digital revenue." },
  { q: "Do we need a Turkish company?", a: "No. The special registration is online and made for companies outside Turkey." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "UAE VAT", desc: "5%, whatever your sales.", href: "/uae-vat-registration-digital-services" },
  { title: "Saudi Arabia VAT", desc: "15%, the highest in the Gulf.", href: "/saudi-arabia-vat-registration-digital-services" },
  { title: "South Korea VAT", desc: "10% from the first consumer sale.", href: "/korea-vat-registration-digital-services" },
  { title: "EU VAT and OSS", desc: "One return for 27 countries.", href: "/eu-vat-oss-registration-non-eu-saas" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function TurkeyVatRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Turkey VAT for Foreign AI, SaaS and Digital Service Providers"}
        description={"Turkey charges 20% VAT on foreign digital services from the first consumer sale. Online registration, monthly VAT Return No. 3 and the Digital Services Tax."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Turkey VAT" }]} />

      <GuideHero
        eyebrow={"Turkey digital tax"}
        title={"Turkey VAT for Foreign AI, SaaS and Digital Service Providers"}
        updated="22 December 2026"
        answer={<>Turkey (Türkiye) charges 20% VAT on software, AI tools, streaming and other electronic services sold by foreign companies to consumers. There is no minimum sales level. You register online through a special system for foreign providers and file VAT Return No. 3 every month. A Turkish business customer accounts for the VAT itself. A separate Digital Services Tax affects only very large groups.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="two" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two taxes with similar names</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">VAT (KDV)</th><th scope="col" className="border border-gray-300 p-3 text-left">Digital Services Tax (DST)</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who</th><td className="border border-gray-300 p-3">Any foreign seller to Turkish consumers</td><td className="border border-gray-300 p-3">Groups with €750 million of global and TRY 20 million of Turkish digital revenue</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Rate</th><td className="border border-gray-300 p-3">20% on the price</td><td className="border border-gray-300 p-3">5% in 2026, falling to 2.5% from January 2027</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Based on</th><td className="border border-gray-300 p-3">Each sale</td><td className="border border-gray-300 p-3">Total Turkish digital revenue</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Do most AI and SaaS start-ups pay it?</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">No</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If you are below the global limit, you can put DST aside and focus on VAT.</p>

        <h2 id="register" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The special registration</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The Revenue Administration runs a website for foreign electronic service providers. You do not need a Turkish company, office or notary.</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Open the electronic service provider portal and fill in the form.</li>
          <li>Give company details, website, contact person and start date.</li>
          <li>You are registered with the Large Taxpayers Office and receive access details.</li>
          <li>File and pay online.</li>
        </ol>

        <h2 id="monthly" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A monthly return, not a quarterly one</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Turkey asks for <strong>VAT Return No. 3 each month</strong>, for the sales of the month before. The due date falls late in the next month and can move with public holidays, so follow the date shown in the portal.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Twelve returns a year is the real cost of Turkey. Automate the monthly sales report before your first filing.</p>

        <h2 id="lira" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Currency, price and refunds</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Convert to lira.</strong> If you sell in dollars or euros, convert each sale at the official rate rules. The lira moves quickly, so a small delay changes the tax.</li>
          <li><strong>Price.</strong> On TRY 600 with VAT inside, TRY 100 is VAT.</li>
          <li><strong>Refunds.</strong> Report refunds in the month they happen and keep proof.</li>
          <li><strong>Costs.</strong> The special registration is for paying VAT on sales. Turkish VAT on your own costs is only recoverable in limited cases.</li>
        </ul>

        <h2 id="b2b" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Business customers</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A Turkish company that buys from a foreign seller declares the VAT itself through the reverse charge. Ask for its <strong>tax number (VKN)</strong>, which has ten digits, and the company name. Without them, treat the sale as a consumer sale.</p>

        <p className="text-gray-600 leading-relaxed mb-4">A Turkish company may also hold back withholding tax on some payments, such as for software rights or online advertising. Check this before you sign a B2B contract.</p>

        <h2 id="risk" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What happens if you ignore it</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The tax office can assess the VAT with interest and penalties. Turkey can also use access limits against providers that do not comply with digital tax rules. For a consumer app, losing access is worse than the tax bill.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Billing Customers in Turkey?"} description={"Send us your Turkish sales by month and currency. We will calculate the VAT and run the monthly return for you."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Turkish Revenue Administration: electronic service providers", href: "https://digitalservice.gib.gov.tr/" },
          { label: "Turkish Revenue Administration", href: "https://www.gib.gov.tr/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Billing Customers in Turkey?"} description={"Send us your Turkish sales by month and currency. We will calculate the VAT and run the monthly return for you."} />
    </main>
  )
}
