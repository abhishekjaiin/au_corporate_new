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

const PAGE_URL = "https://www.theaucorp.com/global-vat-gst-registration-ai-saas"

const toc = [
  { id: "compare", label: "Every place compared" },
  { id: "groups", label: "Three groups to remember" },
  { id: "who", label: "Who pays when a consumer buys abroad?" },
  { id: "ai", label: "Do these taxes cover AI tools?" },
  { id: "evidence", label: "What to collect at checkout" },
  { id: "dates", label: "When returns are due" },
  { id: "order", label: "How to start without panic" },
  { id: "usa", label: "What about the United States?" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Does a SaaS company need to register for VAT in every country?", a: "No. You register only where you have customers and have passed that country's limit, if there is one. In the EU, one OSS registration covers consumer sales in all 27 countries." },
  { q: "Who is liable for VAT when an Australian company sells subscriptions to overseas consumers?", a: "The Australian company is, in most countries. It must charge the tax of the customer's country, unless an app store, marketplace or merchant of record is treated as the seller." },
  { q: "At what sales volume does a foreign SaaS company have to register?", a: "From the first consumer sale in the UK, EU, India, South Korea, Turkey and the Gulf states with VAT. Above A$75,000 in Australia, C$30,000 in Canada and, in Singapore, S$1 million worldwide plus S$100,000 to local consumers." },
  { q: "Do we charge VAT to business customers?", a: "Usually not, if they give a valid tax number. British Columbia, Saskatchewan and Manitoba are the exceptions: business customers pay their sales tax too." },
  { q: "Does Stripe or another payment company pay the tax for us?", a: "Not by default. A payment company moves the money and may calculate the tax. You stay liable, unless you use a merchant of record that sells in its own name." },
  { q: "Do we need a local company to register?", a: "No, in these places a foreign company can register directly. Japan asks a seller with no office there to appoint a tax agent, and some other countries may ask for a representative." },
  { q: "What if we never charged the tax?", a: "You may still owe it from your own pocket, with interest and penalties. Work out the amount first, then decide how to come forward." },
]

const relatedCards = [
  { title: "OIDAR GST in India", desc: "18% from the first sale to an unregistered customer.", href: "/oidar-gst-registration-india" },
  { title: "EU VAT and OSS", desc: "One return for 27 countries.", href: "/eu-vat-oss-registration-non-eu-saas" },
  { title: "UK VAT", desc: "20%, no limit, and a big change in April 2027.", href: "/uk-vat-registration-saas-digital-services" },
  { title: "Australia GST", desc: "10% above A$75,000.", href: "/australia-gst-registration-digital-services" },
  { title: "Singapore GST", desc: "9%, with two tests to meet.", href: "/singapore-gst-registration-overseas-vendor" },
  { title: "Japan consumption tax", desc: "10%, with new platform rules.", href: "/japan-consumption-tax-registration-saas" },
  { title: "Canada GST/HST", desc: "5% to 15%, by province.", href: "/canada-gst-hst-registration-digital-services" },
  { title: "UAE VAT", desc: "5%, whatever your sales.", href: "/uae-vat-registration-digital-services" },
]

export default function GlobalVatGstRegistrationAiSaasPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"VAT and GST Registration for AI and SaaS Companies Selling Worldwide"}
        description={"Where an AI or SaaS company must register for VAT, GST or sales tax abroad: rates, limits, B2B rules and return dates for 16 places and the EU, compared."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Global VAT and GST" }]} />

      <GuideHero
        eyebrow={"Digital tax for AI and SaaS"}
        title={"VAT and GST Registration for AI and SaaS Companies Selling Worldwide"}
        updated="22 December 2026"
        answer={<>If you sell AI tools, SaaS, apps or digital content online, most countries tax the sale where your customer lives, even if you have no office there. India, the UK, the EU, South Korea, Turkey and the Gulf states start from your first consumer sale. Australia, Singapore, Japan and Canada start above a sales limit. Three Canadian provinces also tax business customers. Use the table below to see where you may need to register.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Every place compared</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Where your customer is</th><th scope="col" className="border border-gray-300 p-3 text-left">Tax and rate</th><th scope="col" className="border border-gray-300 p-3 text-left">When a foreign seller must register</th><th scope="col" className="border border-gray-300 p-3 text-left">Business customers</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/oidar-gst-registration-india" className="text-blue-800 font-semibold hover:underline">India</Link></th><td className="border border-gray-300 p-3">GST 18%</td><td className="border border-gray-300 p-3">First sale to an unregistered customer</td><td className="border border-gray-300 p-3">GST-registered customer pays the tax</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/japan-consumption-tax-registration-saas" className="text-blue-800 font-semibold hover:underline">Japan</Link></th><td className="border border-gray-300 p-3">Consumption tax 10%</td><td className="border border-gray-300 p-3">Usually above ¥10 million of taxable sales two years earlier</td><td className="border border-gray-300 p-3">Customer pays, if the service is clearly for businesses only</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/korea-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">South Korea</Link></th><td className="border border-gray-300 p-3">VAT 10%</td><td className="border border-gray-300 p-3">First sale to a consumer</td><td className="border border-gray-300 p-3">Not charged if they give a business registration number</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/australia-gst-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Australia</Link></th><td className="border border-gray-300 p-3">GST 10%</td><td className="border border-gray-300 p-3">Above A$75,000 in 12 months</td><td className="border border-gray-300 p-3">Not charged if they give an ABN and say they are GST-registered</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/uk-vat-registration-saas-digital-services" className="text-blue-800 font-semibold hover:underline">UK</Link></th><td className="border border-gray-300 p-3">VAT 20%</td><td className="border border-gray-300 p-3">First taxable sale</td><td className="border border-gray-300 p-3">Customer pays; narrower from April 2027</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/singapore-gst-registration-overseas-vendor" className="text-blue-800 font-semibold hover:underline">Singapore</Link></th><td className="border border-gray-300 p-3">GST 9%</td><td className="border border-gray-300 p-3">Above S$1 million worldwide and S$100,000 to Singapore consumers</td><td className="border border-gray-300 p-3">GST-registered customers are outside the scheme</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/uae-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">UAE</Link></th><td className="border border-gray-300 p-3">VAT 5%</td><td className="border border-gray-300 p-3">First sale where nobody in the UAE must pay the VAT</td><td className="border border-gray-300 p-3">VAT-registered customer pays</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/saudi-arabia-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Saudi Arabia</Link></th><td className="border border-gray-300 p-3">VAT 15%</td><td className="border border-gray-300 p-3">First sale to a customer who is not registered</td><td className="border border-gray-300 p-3">VAT-registered customer pays</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/bahrain-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Bahrain</Link></th><td className="border border-gray-300 p-3">VAT 10%</td><td className="border border-gray-300 p-3">First sale to a customer who is not registered</td><td className="border border-gray-300 p-3">VAT-registered customer pays</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/oman-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Oman</Link></th><td className="border border-gray-300 p-3">VAT 5%</td><td className="border border-gray-300 p-3">First sale to a customer who is not registered</td><td className="border border-gray-300 p-3">VAT-registered customer pays</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/turkey-vat-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Turkey</Link></th><td className="border border-gray-300 p-3">VAT 20%</td><td className="border border-gray-300 p-3">First sale to a consumer</td><td className="border border-gray-300 p-3">Business customer pays</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/canada-gst-hst-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Canada, federal</Link></th><td className="border border-gray-300 p-3">GST/HST 5% to 15%</td><td className="border border-gray-300 p-3">Above C$30,000 in 12 months</td><td className="border border-gray-300 p-3">Not charged if they give a GST/HST number</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/quebec-qst-registration-digital-services" className="text-blue-800 font-semibold hover:underline">Quebec</Link></th><td className="border border-gray-300 p-3">QST 9.975%</td><td className="border border-gray-300 p-3">Above C$30,000 in 12 months</td><td className="border border-gray-300 p-3">Not charged if they give a QST number</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/british-columbia-pst-registration-saas" className="text-blue-800 font-semibold hover:underline">British Columbia</Link></th><td className="border border-gray-300 p-3">PST 7%</td><td className="border border-gray-300 p-3">Above C$10,000 in 12 months</td><td className="border border-gray-300 p-3"><strong>They pay too</strong></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/saskatchewan-pst-registration-saas" className="text-blue-800 font-semibold hover:underline">Saskatchewan</Link></th><td className="border border-gray-300 p-3">PST 6%</td><td className="border border-gray-300 p-3">First taxable sale</td><td className="border border-gray-300 p-3"><strong>They pay too</strong></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/manitoba-rst-registration-saas" className="text-blue-800 font-semibold hover:underline">Manitoba</Link></th><td className="border border-gray-300 p-3">RST 7%</td><td className="border border-gray-300 p-3">Generally from the first taxable sale</td><td className="border border-gray-300 p-3"><strong>They pay too</strong></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/eu-vat-oss-registration-non-eu-saas" className="text-blue-800 font-semibold hover:underline">EU, 27 countries</Link></th><td className="border border-gray-300 p-3">VAT 17% to 27%</td><td className="border border-gray-300 p-3">First sale to a consumer</td><td className="border border-gray-300 p-3">VAT-registered customer pays</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Rates and limits are as at 22 December 2026.</p>

        <h2 id="groups" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Three groups to remember</h2>
        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">1. No limit: register before or with your first consumer sale</h3>

        <p className="text-gray-600 leading-relaxed mb-4">India, UK, EU, South Korea, Turkey, UAE, Saudi Arabia, Bahrain, Oman, Saskatchewan and, in most cases, Manitoba. A single paid subscription can be enough.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">2. A sales limit: track it every month</h3>

        <p className="text-gray-600 leading-relaxed mb-4">Australia, Singapore, Japan, Canada, Quebec and British Columbia. Many sellers find out a year late that they passed one.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">3. Business customers are taxed too</h3>

        <p className="text-gray-600 leading-relaxed mb-4">British Columbia, Saskatchewan and Manitoba run a sales tax, not a VAT. A company with a tax number still pays. This is the rule B2B software companies miss most often.</p>

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who pays when a consumer buys abroad?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Take an Australian company that sells a US$20 monthly subscription to consumers in five countries. The Australian company is the one who must charge, collect and pay the tax. The consumer only pays the price at checkout.</p>

        <p className="text-gray-600 leading-relaxed mb-4">This changes in three cases:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Your customer is a registered business.</strong> In a VAT or GST country, the customer usually reports the tax itself. This is called the reverse charge.</li>
          <li><strong>You sell through an app store or marketplace.</strong> The platform is often treated as the seller and pays the tax. Your own website sales stay with you.</li>
          <li><strong>You use a merchant of record.</strong> This company resells your product and handles the tax. It costs a share of every sale, so compare it with registering yourself.</li>
        </ul>

        <h2 id="ai" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Do these taxes cover AI tools?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Yes, in almost every case. The laws were written for software, streaming and downloads, and AI products are sold the same way.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">What you sell</th><th scope="col" className="border border-gray-300 p-3 text-left">Usually taxed as a digital service?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Monthly AI subscription</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Prepaid credits or tokens</th><td className="border border-gray-300 p-3">Yes; check when the tax is due, on purchase or on use</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">API access</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">AI-generated images, video, audio or 3D models</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Free plan with no payment</th><td className="border border-gray-300 p-3">No sale, so normally no tax</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Work done by your team for one client</th><td className="border border-gray-300 p-3">Often a different rule; check each country</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Automatic delivery is the usual test. If a person does the real work, the service may be taxed another way.</p>

        <h2 id="evidence" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to collect at checkout</h2>
        <p className="text-gray-600 leading-relaxed mb-4">You need to prove where the customer is and whether it is a business.</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Billing address.</li>
          <li>Country of the payment card.</li>
          <li>IP address at the time of sale.</li>
          <li>Tax number, if the customer says it is a business. Check it where an online checker exists.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Keep two pieces that agree. If they do not agree, ask the customer. Build this in before you launch, because you cannot go back and collect it later.</p>

        <h2 id="dates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When returns are due</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Place</th><th scope="col" className="border border-gray-300 p-3 text-left">How often</th><th scope="col" className="border border-gray-300 p-3 text-left">Due</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">India</th><td className="border border-gray-300 p-3">Monthly</td><td className="border border-gray-300 p-3">20th of the next month</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Turkey</th><td className="border border-gray-300 p-3">Monthly</td><td className="border border-gray-300 p-3">Late the next month; check the date in the portal</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">South Korea</th><td className="border border-gray-300 p-3">Quarterly</td><td className="border border-gray-300 p-3">25th of the month after the quarter</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UAE</th><td className="border border-gray-300 p-3">As set by the tax authority, usually quarterly</td><td className="border border-gray-300 p-3">28 days after the period</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Australia</th><td className="border border-gray-300 p-3">Quarterly</td><td className="border border-gray-300 p-3">28 October, 28 February, 28 April, 28 July</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Singapore, Canada, Quebec, EU</th><td className="border border-gray-300 p-3">Quarterly</td><td className="border border-gray-300 p-3">End of the month after the quarter</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UK</th><td className="border border-gray-300 p-3">Usually quarterly</td><td className="border border-gray-300 p-3">One month and seven days after the period</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Japan</th><td className="border border-gray-300 p-3">Yearly, with interim payments for larger sellers</td><td className="border border-gray-300 p-3">Two months after the year ends, for companies</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="order" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to start without panic</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Export 24 months of sales</strong> by country, by customer type and by channel.</li>
          <li><strong>Remove</strong> app store and marketplace sales where the platform pays the tax.</li>
          <li><strong>Compare</strong> the rest with the table above.</li>
          <li><strong>Fix the biggest gaps first.</strong> Look at sales, rate and how long you have been late.</li>
          <li><strong>Decide on prices.</strong> Either add tax at checkout or show one price with tax inside it.</li>
          <li><strong>Register, then file.</strong> Do not charge tax before you are registered, unless the country tells you to.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">If you are already late, coming forward before a letter arrives usually costs less. Ask us before you file anything for past periods.</p>

        <h2 id="usa" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What about the United States?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The US has no VAT and no national GST. Each state sets its own sales tax, and states do not agree on whether SaaS is taxable. Most look at your sales into the state, often US$100,000 a year. It needs a separate review, state by state. American sellers can also read <Link href="/usa-to-india/global-vat" className="text-blue-800 font-semibold hover:underline">global VAT for US companies</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate helps AI, SaaS and app companies find out where they owe digital tax, register, file on time and keep the evidence. Meshy AI, an AI 3D model generator, is a current client. You get one team, a fixed written fee and a free first call. If a country needs a local agent, we tell you before you start and agree the cost in writing.</p>

        <GuideCTA title={"Not Sure Where You Owe Tax?"} description={"Send us your sales by country for the last 12 months. We will tell you where you need to register, where you do not, and what to fix first."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "European Commission: VAT One Stop Shop", href: "https://vat-one-stop-shop.ec.europa.eu/index_en" },
          { label: "HMRC: VAT on digital services to consumers", href: "https://www.gov.uk/guidance/the-vat-rules-if-you-supply-digital-services-to-private-consumers" },
          { label: "IRAS: GST", href: "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)" },
          { label: "National Tax Agency of Japan: consumption tax", href: "https://www.nta.go.jp/english/taxes/consumption_tax/index.htm" },
          { label: "Australian Taxation Office", href: "https://www.ato.gov.au/" },
          { label: "Canada Revenue Agency", href: "https://www.canada.ca/en/revenue-agency.html" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Tax rules and rates change; confirm the current position before acting.</p>
      </article>

      <GuideLeadForm title={"Not Sure Where You Owe Tax?"} description={"Send us your sales by country for the last 12 months. We will tell you where you need to register, where you do not, and what to fix first."} />
    </main>
  )
}
