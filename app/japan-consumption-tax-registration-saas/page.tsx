import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/japan-consumption-tax-registration-saas"

const toc = [
  { id: "type", label: "B2B or B2C: Japan looks at the service, not the customer" },
  { id: "notice", label: "If you are B2B, you must say so" },
  { id: "limit", label: "The ¥10 million test" },
  { id: "platform", label: "Platform taxation since April 2025" },
  { id: "invoice", label: "Why Japanese business customers ask for a T-number" },
  { id: "steps", label: "How registration and filing work" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the consumption tax rate in Japan for SaaS?", a: "10%. The reduced 8% rate is for food and some newspapers, not software." },
  { q: "Is there a threshold for foreign SaaS sellers in Japan?", a: "Yes, usually ¥10 million of taxable B2C sales in Japan in the base period, two years earlier. Large or newly formed companies can be taxable sooner." },
  { q: "Do we need a Japanese company to register?", a: "No. You need a tax agent in Japan if you have no office there." },
  { q: "Do Apple and Google pay Japanese consumption tax for us?", a: "A platform named by the National Tax Agency pays it on sales made through its own payment system. Check the published list for the platform you use." },
  { q: "Does an AI tool used by freelancers count as B2C?", a: "Yes, if anyone can sign up. Freelancers and companies using an open plan do not make it B2B." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "South Korea VAT", desc: "10% from the first consumer sale.", href: "/korea-vat-registration-digital-services" },
  { title: "Singapore GST", desc: "9%, with two tests to meet.", href: "/singapore-gst-registration-overseas-vendor" },
  { title: "Australia GST", desc: "10% above A$75,000.", href: "/australia-gst-registration-digital-services" },
  { title: "Global VAT for Japanese companies", desc: "For sellers based in Japan.", href: "/japan-to-india/global-vat" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function JapanConsumptionTaxRegistrationSaasPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Japan Consumption Tax for Foreign AI and SaaS Companies"}
        description={"When a foreign SaaS or AI company must pay 10% Japan consumption tax: the ¥10 million test, B2B notice, platform taxation, tax agent and yearly return."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Japan Consumption Tax" }]} />

      <GuideHero
        eyebrow={"Japan digital tax"}
        title={"Japan Consumption Tax for Foreign AI and SaaS Companies"}
        updated="22 December 2026"
        answer={<>Japan charges 10% consumption tax (JCT) on software, cloud tools, apps and other online services sold to customers in Japan. If your service is clearly for businesses only, the Japanese customer reports the tax. If consumers can sign up, you do. A foreign seller is usually exempt until its taxable sales in Japan pass ¥10 million in the base period, which is normally two years earlier. Since April 2025, large app stores pay the tax on sales made through them.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="type" className="text-2xl font-bold text-gray-900 mt-12 mb-4">B2B or B2C: Japan looks at the service, not the customer</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Most countries ask for a tax number. Japan asks a different question: <strong>who is this service made for?</strong></p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your service</th><th scope="col" className="border border-gray-300 p-3 text-left">Japan treats it as</th><th scope="col" className="border border-gray-300 p-3 text-left">Who pays the 10%</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Enterprise software sold under a negotiated contract</th><td className="border border-gray-300 p-3">B2B</td><td className="border border-gray-300 p-3">The Japanese customer, by reverse charge</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Advertising space sold to companies</th><td className="border border-gray-300 p-3">B2B</td><td className="border border-gray-300 p-3">The Japanese customer</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">AI tool with open sign-up by card</th><td className="border border-gray-300 p-3">B2C, even if companies also buy it</td><td className="border border-gray-300 p-3">You</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tool marked &quot;for business use&quot; that anyone can still buy</th><td className="border border-gray-300 p-3">B2C</td><td className="border border-gray-300 p-3">You</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Games, e-books, music, video</th><td className="border border-gray-300 p-3">B2C</td><td className="border border-gray-300 p-3">You</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A line on your website is not enough. The National Tax Agency says a service stays B2C if you cannot in practice stop consumers from signing up.</p>

        <h2 id="notice" className="text-2xl font-bold text-gray-900 mt-12 mb-4">If you are B2B, you must say so</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A foreign seller of B2B digital services has one duty: tell the customer, before the sale, that the reverse charge applies. Put it where the buyer will see it, such as the price page, the order form or the contract.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Example: &quot;This service is subject to the reverse charge under Japan&apos;s Consumption Tax Act. The customer is responsible for reporting the tax.&quot;</p>

        <h2 id="limit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The ¥10 million test</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Count only taxable sales in Japan. For a foreign seller of digital services, that means its <strong>B2C sales</strong>. B2B sales do not count.</li>
          <li>Look at the <strong>base period</strong>, normally the financial year two years before the current one.</li>
          <li>A new foreign company can be taxable from the start if its capital is ¥10 million or more. There is also a test on the first six months of the previous year.</li>
        </ul>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Year</th><th scope="col" className="border border-gray-300 p-3 text-left">B2C sales in Japan</th><th scope="col" className="border border-gray-300 p-3 text-left">Result, looking only at the base period</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2025</th><td className="border border-gray-300 p-3">¥14 million</td><td className="border border-gray-300 p-3">Sets the position for 2027</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2026</th><td className="border border-gray-300 p-3">¥22 million</td><td className="border border-gray-300 p-3">Sets the position for 2028</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2027</th><td className="border border-gray-300 p-3">Any amount</td><td className="border border-gray-300 p-3">Taxable, because 2025 was above ¥10 million</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Check all the tests before you decide that you are exempt.</p>

        <h2 id="platform" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Platform taxation since April 2025</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Under this rule, the platform pays the tax if all of these are true:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>you are a foreign business and sell B2C digital services;</li>
          <li>the customer pays through the platform;</li>
          <li>the National Tax Agency has named the platform as a &quot;specified platform business&quot;.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">The agency names platforms that collect more than ¥5 billion a year for foreign sellers, and publishes the list. <strong>Sales on your own website are still yours to report.</strong> Split your Japan sales by channel before you do the ¥10 million test.</p>

        <h2 id="invoice" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why Japanese business customers ask for a T-number</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Since October 2023, Japanese companies need a <strong>qualified invoice</strong> to recover consumption tax in full. It shows the seller&apos;s registration number, a T followed by 13 digits.</p>

        <p className="text-gray-600 leading-relaxed mb-4">If companies buy your open sign-up plan, they may ask for one. You can register for this even when your sales are below ¥10 million, but you then have to file and pay the tax. Weigh the customers you keep against the cost.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How registration and filing work</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Sort your products into B2B and B2C.</li>
          <li>Test your sales and capital against the exemption rules.</li>
          <li>Appoint a <strong>tax agent</strong> in Japan. A foreign company with no office there needs one for returns, notices and payment.</li>
          <li>File the notice that you are taxable and, if you want it, the invoice registration.</li>
          <li>Charge 10%. On a price of ¥2,200 with tax inside, the tax is ¥200.</li>
          <li>File the yearly return. For a company it is due within two months after the year ends. Larger payers also make interim payments.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Japan&apos;s rules treat the customer&apos;s address as the place of sale. Compare the address given with the country of the payment card, and keep both.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Selling an AI or SaaS Product in Japan?"} description={"Tell us how customers sign up and your Japan sales for the last two years. We will say whether you are B2B or B2C, and whether the exemption still covers you."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "National Tax Agency: consumption tax on cross-border digital services", href: "https://www.nta.go.jp/english/taxes/consumption_tax/index.htm" },
          { label: "National Tax Agency: leaflet on electronic services (PDF)", href: "https://www.nta.go.jp/english/taxes/consumption_tax/0024006-219.pdf" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Selling an AI or SaaS Product in Japan?"} description={"Tell us how customers sign up and your Japan sales for the last two years. We will say whether you are B2B or B2C, and whether the exemption still covers you."} />
    </main>
  )
}
