import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/korea-vat-registration-digital-services"

const toc = [
  { id: "covered", label: "What Korea taxes" },
  { id: "b2b", label: "The ten-digit number that removes the tax" },
  { id: "timeline", label: "Your first 90 days" },
  { id: "price", label: "Won prices and the tax inside them" },
  { id: "stores", label: "App stores and direct sales" },
  { id: "limits", label: "What the simplified system does not give you" },
  { id: "records", label: "Records to keep" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is there a VAT threshold for foreign digital sellers in South Korea?", a: "No. The duty starts with the first sale to a Korean consumer." },
  { q: "Do we need a Korean tax representative?", a: "The simplified online registration is made for foreign companies and can be done without a Korean company. Many sellers still use an adviser because of the language and the portal." },
  { q: "How often are Korean VAT returns filed?", a: "Every quarter, by the 25th of the month after the quarter." },
  { q: "Do Korean companies pay VAT on our SaaS?", a: "You do not charge it if they give a valid business registration number. The customer deals with any VAT on its own side." },
  { q: "Can we claim back Korean VAT on our costs?", a: "Not under the simplified system." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "Japan consumption tax", desc: "10%, with new platform rules.", href: "/japan-consumption-tax-registration-saas" },
  { title: "Singapore GST", desc: "9%, with two tests to meet.", href: "/singapore-gst-registration-overseas-vendor" },
  { title: "Turkey VAT", desc: "20% and a monthly return.", href: "/turkey-vat-registration-digital-services" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
  { title: "South Korea to India", desc: "For Korean companies opening in India.", href: "/south-korea-to-india" },
]

export default function KoreaVatRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"South Korea VAT for Foreign AI, SaaS and App Companies"}
        description={"South Korea charges 10% VAT on foreign digital services from the first consumer sale. Simplified registration on Hometax, quarterly dates and B2B rules."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "South Korea VAT" }]} />

      <GuideHero
        eyebrow={"South Korea digital tax"}
        title={"South Korea VAT for Foreign AI, SaaS and App Companies"}
        updated="22 December 2026"
        answer={<>A foreign company that sells apps, software, AI tools or other electronic services to consumers in South Korea must charge 10% VAT. There is no minimum sales level. You use a simplified online registration, due within 20 days of starting to sell, and file every quarter by the 25th of the next month. Sales to Korean businesses that give their business registration number are left out.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="covered" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What Korea taxes</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Games, apps, software and updates</li>
          <li>Cloud and SaaS subscriptions</li>
          <li>AI chat, image, video and code tools</li>
          <li>Music, films, e-books and online courses</li>
          <li>Advertising and brokerage delivered online</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">The buyer must be in Korea and the service must reach a phone or computer over a network.</p>

        <h2 id="b2b" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The ten-digit number that removes the tax</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Korean businesses have a <strong>business registration number</strong> with ten digits, in the form 000-00-00000. When a customer gives you this number, the sale falls outside your simplified VAT return.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Add a field for it to your Korean checkout. Without it, a sale to a company looks the same as a sale to a student, and you owe 10% on it.</p>

        <h2 id="timeline" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Your first 90 days</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">When</th><th scope="col" className="border border-gray-300 p-3 text-left">What to do</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Before launch</th><td className="border border-gray-300 p-3">Add the business number field, set prices in won, choose tax-inside or tax-added</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Day 1</th><td className="border border-gray-300 p-3">First paid sale to a Korean consumer</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">By day 20</th><td className="border border-gray-300 p-3">Apply for simplified registration on the National Tax Service site, Hometax</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">End of the quarter</th><td className="border border-gray-300 p-3">Total your consumer sales and refunds</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">25th of the next month</th><td className="border border-gray-300 p-3">File the return and pay</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The four dates are <strong>25 April, 25 July, 25 October and 25 January</strong>.</p>

        <h2 id="price" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Won prices and the tax inside them</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Korean consumers expect the price they see to be the price they pay. If your plan costs ₩11,000 with VAT inside, ₩1,000 is the tax and ₩10,000 is yours.</p>

        <p className="text-gray-600 leading-relaxed mb-4">If you take payment in dollars, convert the sales to won with the method the tax office accepts, and use the same method each quarter.</p>

        <h2 id="stores" className="text-2xl font-bold text-gray-900 mt-12 mb-4">App stores and direct sales</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Where an open market or app store runs the sale for you, the operator can be treated as the supplier and report the VAT. Your website sales are still yours. Many game and AI companies have both, so reconcile the store reports with your own billing before each return.</p>

        <h2 id="limits" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the simplified system does not give you</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>No refund of Korean VAT</strong> you pay on local costs, such as events or advertising.</li>
          <li><strong>No Korean tax invoices.</strong> A customer that needs one may ask for a different setup.</li>
          <li><strong>No cover for an office or staff.</strong> If you have people in Korea closing sales, you may have a fixed place of business. Then normal registration and corporate tax can apply.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Korea&apos;s 2026 tax reform plan has changes for foreign companies with a fixed place of business from January 2027. It still needed approval from the National Assembly when we wrote this page, so check before you rely on it.</p>

        <h2 id="records" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Records to keep</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Keep the date, amount, service and customer location for each sale, plus every business number you relied on. Keep them for at least five years. The tax office can ask for transaction details.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Have Paying Users in South Korea?"} description={"Send us the date of your first Korean sale and your sales by month. We will confirm what is due and set up registration and quarterly filing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "National Tax Service of Korea (English)", href: "https://www.nts.go.kr/english/main.do" },
          { label: "Hometax portal", href: "https://www.hometax.go.kr/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Have Paying Users in South Korea?"} description={"Send us the date of your first Korean sale and your sales by month. We will confirm what is due and set up registration and quarterly filing."} />
    </main>
  )
}
