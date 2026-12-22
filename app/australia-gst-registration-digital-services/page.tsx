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

const PAGE_URL = "https://www.theaucorp.com/australia-gst-registration-digital-services"

const toc = [
  { id: "count", label: "What counts towards A$75,000" },
  { id: "choose", label: "Simplified or standard registration?" },
  { id: "abn", label: "The ABN question at checkout" },
  { id: "dates", label: "Four dates a year" },
  { id: "platform", label: "When the platform pays" },
  { id: "late", label: "If you passed the limit last year" },
  { id: "home", label: "Are you an Australian company selling abroad?" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the GST threshold for overseas companies in Australia?", a: "A$75,000 of sales connected with Australia in 12 months, looking back or forward." },
  { q: "Do we need an ABN?", a: "Not for simplified registration. The ATO gives you a 12-digit reference number instead." },
  { q: "Can we claim Australian GST back?", a: "Only with standard registration. Simplified sellers cannot claim credits." },
  { q: "Do we charge GST to Australian business customers?", a: "Not if they give an ABN and state that they are registered for GST. Charge it if either is missing." },
  { q: "Is AI software subject to GST in Australia?", a: "Yes. Digital products and services sold to Australian consumers are taxable, and that covers AI subscriptions and credits." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "Singapore GST", desc: "9%, with two tests to meet.", href: "/singapore-gst-registration-overseas-vendor" },
  { title: "Japan consumption tax", desc: "10%, with new platform rules.", href: "/japan-consumption-tax-registration-saas" },
  { title: "UK VAT", desc: "20%, no limit, and a big change in April 2027.", href: "/uk-vat-registration-saas-digital-services" },
  { title: "Global VAT for Australian companies", desc: "For sellers based in Australia.", href: "/australia-to-india/global-vat" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function AustraliaGstRegistrationDigitalServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Australia GST for Overseas AI, SaaS and Digital Companies"}
        description={"Overseas SaaS and AI sellers must register for Australian GST above A$75,000. Simplified or standard registration, the ABN rule, quarterly dates, examples."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Australia GST" }]} />

      <GuideHero
        eyebrow={"Australia digital tax"}
        title={"Australia GST for Overseas AI, SaaS and Digital Companies"}
        updated="22 December 2026"
        answer={<>An overseas company must register for Australian GST once its sales to Australian consumers reach A$75,000 in 12 months. The rate is 10%. Most digital sellers choose simplified registration, which needs no Australian Business Number (ABN) and has a short quarterly return. You do not charge GST to a customer who gives an ABN and says it is registered for GST.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="count" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What counts towards A$75,000</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Look back 12 months and also forward 12 months. If either total reaches A$75,000, you need to register, and you should do so within 21 days.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Sale</th><th scope="col" className="border border-gray-300 p-3 text-left">Count it?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Subscription to an Australian consumer from your website</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sale to an Australian business without GST registration</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sale to a business that gave an ABN and said it is GST-registered</th><td className="border border-gray-300 p-3">No</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sale through an app store that is liable for the GST</th><td className="border border-gray-300 p-3">No; the store reports it</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sale to customers in New Zealand</th><td className="border border-gray-300 p-3">No; New Zealand has its own GST</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A fast-growing AI tool can pass the forward test long before the backward one. Check your forecast each month.</p>

        <h2 id="choose" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Simplified or standard registration?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Simplified</th><th scope="col" className="border border-gray-300 p-3 text-left">Standard</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Identifier</th><td className="border border-gray-300 p-3">12-digit ATO reference number (ARN)</td><td className="border border-gray-300 p-3">ABN</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Proof of identity</th><td className="border border-gray-300 p-3">Light, online</td><td className="border border-gray-300 p-3">More documents, takes longer</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Claim back GST on Australian costs</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Issue tax invoices</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Best for</th><td className="border border-gray-300 p-3">Sales to consumers and few local costs</td><td className="border border-gray-300 p-3">Local events, contractors or large B2B sales</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Most AI and SaaS sellers start with simplified. You can move to standard later.</p>

        <h2 id="abn" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The ABN question at checkout</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Two things are needed before you can leave out GST:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>the customer&apos;s <strong>ABN</strong>, and</li>
          <li>a <strong>statement that it is registered for GST</strong>.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">An ABN alone is not enough, because many small Australian businesses have an ABN but no GST registration. Use a tick box: &quot;I am registered for GST in Australia.&quot; You can check the number on the free ABN Lookup site.</p>

        <h2 id="dates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Four dates a year</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Sales in</th><th scope="col" className="border border-gray-300 p-3 text-left">Return and payment due</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">July to September</th><td className="border border-gray-300 p-3">28 October</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">October to December</th><td className="border border-gray-300 p-3">28 February</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">January to March</th><td className="border border-gray-300 p-3">28 April</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">April to June</th><td className="border border-gray-300 p-3">28 July</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Simplified sellers file online. You report total sales and the GST. On a price of A$33 with GST inside, the GST is one eleventh: A$3.</p>

        <h2 id="platform" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When the platform pays</h2>
        <p className="text-gray-600 leading-relaxed mb-4">If you sell through an electronic distribution platform, such as an app store or marketplace, the operator is usually responsible for the GST. Ask for written confirmation and keep it. Do not add GST a second time on those sales.</p>

        <h2 id="late" className="text-2xl font-bold text-gray-900 mt-12 mb-4">If you passed the limit last year</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Work out the month you passed it. GST is counted from then, whether or not you added it to your price. If your price did not mention GST, the ATO treats the GST as part of what you received. So on A$110,000 of sales you owe A$10,000, not A$11,000.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Register first, then report the past periods. Penalties and interest depend on the facts and on whether you came forward yourself.</p>

        <h2 id="home" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Are you an Australian company selling abroad?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">This page is about overseas sellers. If you are based in Australia, read <Link href="/australia-to-india/global-vat" className="text-blue-800 font-semibold hover:underline">global VAT for Australian companies</Link> and our <Link href="/global-vat-gst-registration-ai-saas" className="text-blue-800 font-semibold hover:underline">comparison of all countries</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Close to A$75,000 in Australian Sales?"} description={"Send us your monthly Australian sales. We will find the month you pass the limit and help you choose the right registration."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Australian Taxation Office: GST for non-resident businesses", href: "https://www.ato.gov.au/" },
          { label: "ABN Lookup", href: "https://abr.business.gov.au/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Close to A$75,000 in Australian Sales?"} description={"Send us your monthly Australian sales. We will find the month you pass the limit and help you choose the right registration."} />
    </main>
  )
}
