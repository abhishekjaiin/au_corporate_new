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

const PAGE_URL = "https://www.theaucorp.com/eu-vat-oss-registration-non-eu-saas"

const toc = [
  { id: "threshold", label: "The €10,000 limit is not for you" },
  { id: "rates", label: "VAT rates in all 27 countries" },
  { id: "oss", label: "How non-Union OSS works" },
  { id: "dates", label: "Quarterly dates" },
  { id: "b2b", label: "Business customers: check the number in VIES" },
  { id: "evidence", label: "Location evidence" },
  { id: "gaps", label: "What OSS does not cover" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Does a non-EU SaaS company have to charge EU VAT?", a: "Yes, on sales to EU consumers, from the first sale. Sales to businesses with a valid VAT number use the reverse charge." },
  { q: "What is non-Union OSS?", a: "It is the EU One Stop Shop for companies based outside the EU. One registration and one quarterly return cover consumer services in all 27 countries." },
  { q: "Which EU country should we choose for OSS?", a: "Any of the 27. Many companies that work in English choose Ireland. Your VAT rates do not change with the choice." },
  { q: "Do we need a fiscal representative for non-Union OSS?", a: "Normally not for the non-Union scheme. Check the practice of the country you choose." },
  { q: "We are an Indian or Australian company selling AI subscriptions to consumers and businesses in Europe. What do we do?", a: "Register for non-Union OSS for the consumers, and check each business VAT number in VIES. Register in the UK separately if you have UK customers." },
]

const relatedCards = [
  { title: "All countries compared", desc: "Rates, limits and return dates in one table.", href: "/global-vat-gst-registration-ai-saas" },
  { title: "UK VAT", desc: "20%, no limit, and a big change in April 2027.", href: "/uk-vat-registration-saas-digital-services" },
  { title: "Turkey VAT", desc: "20% and a monthly return.", href: "/turkey-vat-registration-digital-services" },
  { title: "Canada GST/HST", desc: "5% to 15%, by province.", href: "/canada-gst-hst-registration-digital-services" },
  { title: "Europe to India", desc: "For European companies opening in India.", href: "/europe-to-india" },
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
]

export default function EuVatOssRegistrationNonEuSaasPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"EU VAT and OSS for Non-EU AI and SaaS Companies"}
        description={"A non-EU SaaS or AI company owes VAT from its first EU consumer sale. Use one non-Union OSS registration for 27 countries. Rates, dates and B2B rules."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "EU VAT and OSS" }]} />

      <GuideHero
        eyebrow={"EU digital tax"}
        title={"EU VAT and OSS for Non-EU AI and SaaS Companies"}
        updated="22 December 2026"
        answer={<>A company outside the EU that sells software, AI tools or other digital services to EU consumers owes VAT from the first sale. The rate is that of the customer&apos;s country, from 17% to 27%. You do not need 27 registrations. With the non-Union One Stop Shop (OSS), you register once, in any EU country you choose, and file one return each quarter. Business customers with a valid VAT number pay the VAT themselves.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="threshold" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The €10,000 limit is not for you</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many guides mention a €10,000 limit for EU sales. It is only for sellers <strong>based in the EU</strong>. A company in the US, India, the UK, Australia or Singapore has no limit.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Seller based in</th><th scope="col" className="border border-gray-300 p-3 text-left">First EU consumer sale</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">France, selling €6,000 across the EU</th><td className="border border-gray-300 p-3">May charge French VAT</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">United States, selling €60 in the EU</th><td className="border border-gray-300 p-3">Must charge the customer&apos;s VAT</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="rates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">VAT rates in all 27 countries</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Standard rate</th><th scope="col" className="border border-gray-300 p-3 text-left">Countries</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">17%</th><td className="border border-gray-300 p-3">Luxembourg</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">18%</th><td className="border border-gray-300 p-3">Malta</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">19%</th><td className="border border-gray-300 p-3">Cyprus, Germany</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">20%</th><td className="border border-gray-300 p-3">Austria, Bulgaria, France</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">21%</th><td className="border border-gray-300 p-3">Belgium, Czech Republic, Latvia, Lithuania, Netherlands, Romania, Spain</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">22%</th><td className="border border-gray-300 p-3">Italy, Slovenia</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">23%</th><td className="border border-gray-300 p-3">Ireland, Poland, Portugal, Slovakia</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">24%</th><td className="border border-gray-300 p-3">Estonia, Greece</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">25%</th><td className="border border-gray-300 p-3">Croatia, Denmark, Sweden</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">25.5%</th><td className="border border-gray-300 p-3">Finland</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">27%</th><td className="border border-gray-300 p-3">Hungary</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Software and AI subscriptions take the standard rate. E-books and some news products can be lower.</p>

        <h2 id="oss" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How non-Union OSS works</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Pick one EU country.</strong> You are free to choose. Language, portal and response time matter more than its VAT rate, because you charge the customer&apos;s rate in any case.</li>
          <li><strong>Register online.</strong> You receive a number that starts with <strong>EU</strong>. It is not a normal VAT number.</li>
          <li><strong>Charge</strong> each consumer the VAT of the country where they live.</li>
          <li><strong>File one return</strong> a quarter, listing sales and VAT by country.</li>
          <li><strong>Pay once</strong>, in the chosen country. It shares the money with the others.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Your return must cover consumer services in every EU country, including the one you registered in.</p>

        <h2 id="dates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Quarterly dates</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Quarter</th><th scope="col" className="border border-gray-300 p-3 text-left">Return and payment due</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">January to March</th><td className="border border-gray-300 p-3">30 April</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">April to June</th><td className="border border-gray-300 p-3">31 July</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">July to September</th><td className="border border-gray-300 p-3">31 October</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">October to December</th><td className="border border-gray-300 p-3">31 January</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The date does not move for a weekend. A nil return is needed when you had no sales. Repeated failures can lead to exclusion from the scheme, and then you would have to register country by country.</p>

        <h2 id="b2b" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Business customers: check the number in VIES</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Ask for the VAT number and check it in <strong>VIES</strong>, the Commission&apos;s free checker. If it is valid, charge no VAT and write &quot;reverse charge&quot; on the invoice. Save the check result with its date. If there is no valid number, charge VAT.</p>

        <h2 id="evidence" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Location evidence</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Keep two pieces that agree, such as billing address, IP address, bank country or SIM country code. Keep OSS records for <strong>ten years</strong>. That is longer than most countries ask for, so set your data deletion rules with care.</p>

        <h2 id="gaps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What OSS does not cover</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Sales to <strong>UK</strong> customers. The UK left the scheme. See <Link href="/uk-vat-registration-saas-digital-services" className="text-blue-800 font-semibold hover:underline">UK VAT</Link>.</li>
          <li>Norway, Switzerland and Iceland. They are not in the EU VAT area.</li>
          <li>VAT on your own EU costs. There is a separate refund process.</li>
          <li>Sales through an app store that is treated as the seller. The store reports those.</li>
          <li>B2B reverse-charge sales. They do not go in the OSS return.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Selling to Consumers in Europe?"} description={"Send us your EU sales by country. We will set up one OSS registration, check past periods and file each quarter."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "European Commission: VAT One Stop Shop", href: "https://vat-one-stop-shop.ec.europa.eu/index_en" },
          { label: "Your Europe: VAT rules and rates", href: "https://europa.eu/youreurope/business/taxation/vat/vat-rules-rates/index_en.htm" },
          { label: "VIES: check a VAT number", href: "https://ec.europa.eu/taxation_customs/vies/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Selling to Consumers in Europe?"} description={"Send us your EU sales by country. We will set up one OSS registration, check past periods and file each quarter."} />
    </main>
  )
}
