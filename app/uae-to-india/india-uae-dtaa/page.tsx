import { RuleSources } from "@/components/guide/RuleSources"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideServiceBox } from "@/components/guide/GuideServiceBox"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/uae-to-india/india-uae-dtaa"

const toc = [
  { id: "rates", label: "The rates in one table" },
  { id: "services", label: "Service fees: the point most groups miss" },
  { id: "resident", label: "Is your UAE company a treaty resident?" },
  { id: "certificate", label: "The residency certificate and Indian forms" },
  { id: "uae-tax", label: "UAE corporate tax on Indian income" },
  { id: "ppt", label: "The purpose test and substance" },
  { id: "example", label: "Worked example: ₹1 crore of dividend" },
  { id: "exit", label: "Selling the Indian company" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is a free zone company a treaty resident?", a: "It can be, if it is incorporated in the UAE, managed and controlled wholly there, and holds a tax residency certificate. A licence alone is not enough." },
  { q: "What is the dividend tax rate from India to the UAE?", a: "10% with a residency certificate and Form 41. Without them, 20% plus surcharge and cess." },
  { q: "Are management fees to Dubai taxed in India?", a: "The treaty has no article on technical fees, so they are often treated as business profits, taxable only with a presence in India. Officers may argue otherwise, so keep strong records." },
  { q: "Do Indian citizens living in Dubai use the same treaty?", a: "Yes, as individuals, with different residence tests based on days in the UAE. This page covers companies." },
  { q: "Can India tax the sale of my Indian company?", a: "Yes. The treaty lets India tax gains on shares of an Indian company." },
]

const relatedCards = [
  { title: "UAE to India guide", desc: "Structure, cost and timeline.", href: "/uae-to-india" },
  { title: "UAE documents", desc: "Attestation, step by step.", href: "/uae-to-india/documents" },
  { title: "Taxes in India", desc: "All rates and dates.", href: "/taxes-for-indian-subsidiary" },
  { title: "Tax service", desc: "Treaty papers and withholding.", href: "/corporate-tax-gst-transfer-pricing" },
]

export default function UaeToIndiaIndiaUaeDtaaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"India-UAE Tax Treaty (DTAA) for Companies Investing from Dubai"}
        description={"India-UAE tax treaty for a UAE parent: 10% dividends, 5% or 12.5% interest, 10% royalties, service fees, residency certificate, substance and share sales."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
        isPartOfUrl="https://www.theaucorp.com/uae-to-india"
      />

      <Breadcrumb items={[{ label: "UAE to India", href: "/uae-to-india" }, { label: "India-UAE tax treaty" }]} />

      <GuideHero
        eyebrow={"India-UAE tax treaty"}
        title={"India-UAE Tax Treaty (DTAA) for Companies Investing from Dubai"}
        updated="22 December 2026"
        answer={<>Under the India-UAE tax treaty, India taxes dividends paid to a UAE parent at 10%, interest at 12.5% (5% for banks) and royalties at 10%. The UAE company must be resident there, with a tax residency certificate, and be managed and controlled in the UAE. A company with no real activity can lose these rates. Gains on Indian company shares stay taxable in India.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="rates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The rates in one table</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment from India</th><th scope="col" className="border border-gray-300 p-3 text-left">Treaty limit</th><th scope="col" className="border border-gray-300 p-3 text-left">Without the treaty</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">20% plus surcharge and cess</td><td className="border border-gray-300 p-3">The UAE company must be the real owner</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest, bank lender</th><td className="border border-gray-300 p-3">5%</td><td className="border border-gray-300 p-3">Depends on the loan</td><td className="border border-gray-300 p-3">Banks and similar lenders</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest, other lender, such as a parent</th><td className="border border-gray-300 p-3">12.5%</td><td className="border border-gray-300 p-3">Depends on the loan</td><td className="border border-gray-300 p-3">RBI borrowing rules also apply</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">20% plus surcharge and cess</td><td className="border border-gray-300 p-3">Written licence needed</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Service and management fees</th><td className="border border-gray-300 p-3">No separate article</td><td className="border border-gray-300 p-3">20% plus surcharge and cess on technical fees</td><td className="border border-gray-300 p-3">See below</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Gain on Indian company shares</th><td className="border border-gray-300 p-3">Taxable in India</td><td className="border border-gray-300 p-3">12.5% plus surcharge and cess on long-term gains</td><td className="border border-gray-300 p-3">The treaty gives no exemption</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A treaty rate includes surcharge and cess. The domestic rate does not, so the gap is larger than it looks.</p>

        <h2 id="services" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Service fees: the point most groups miss</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Most Indian treaties have an article on fees for technical services. The UAE treaty does not. The usual reading is that such fees are business profits, which India can tax only if the UAE company has a taxable presence in India.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Tax officers do not always accept this. They may call the fee a royalty, or say that visits by staff created a presence: the treaty has a service rule of more than nine months within 12 months. Keep the contract, time records and travel days. If the amount is large, ask for a lower deduction certificate before you pay.</p>

        <h2 id="resident" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Is your UAE company a treaty resident?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Two conditions apply to a company: it is <strong>incorporated in the UAE</strong>, and it is <strong>managed and controlled wholly in the UAE</strong>. A free zone licence covers the first. The second is about facts.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Question an officer asks</th><th scope="col" className="border border-gray-300 p-3 text-left">Good evidence</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Where does the board meet?</th><td className="border border-gray-300 p-3">Minutes that show meetings in the UAE, with travel records</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who decides on the Indian investment?</th><td className="border border-gray-300 p-3">Papers and emails from people based in the UAE</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Is there an office and staff?</th><td className="border border-gray-300 p-3">Lease, payroll, visas</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who runs the UAE bank account?</th><td className="border border-gray-300 p-3">Signatories living in the UAE</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Why is India held through the UAE?</th><td className="border border-gray-300 p-3">A business reason other than tax</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If the real decisions are made in India, the UAE company can even be treated as tax resident in India.</p>

        <h2 id="certificate" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The residency certificate and Indian forms</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Apply to the UAE Federal Tax Authority for a tax residency certificate for treaty use. Name India as the country.</li>
          <li>Get a new one for each period in which India pays you.</li>
          <li>File <strong>Form 41</strong> (earlier Form 10F) on the Indian tax portal.</li>
          <li>Give the Indian company a short declaration: real owner of the income, no taxable presence in India, not set up mainly for the treaty.</li>
          <li>The Indian company deducts tax and files <strong>Forms 145 and 146</strong> (earlier 15CA and 15CB) before the bank pays.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">The papers must exist before the payment. If they come later, the Indian company should deduct at the full rate and you claim a refund.</p>

        <h2 id="uae-tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">UAE corporate tax on Indian income</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The UAE has taxed company profits at 9% above the threshold since June 2023. For an Indian subsidiary, three points matter:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Dividends and gains</strong> can be exempt under the participation exemption. The main tests are a 5% holding or a minimum cost, 12 months, and a subsidiary taxed at 9% or more. An Indian company paying about 25% meets the last one.</li>
          <li><strong>Royalties, interest and fees</strong> are taxable, with a credit for Indian tax up to the UAE tax on that income. India takes 10% and the UAE charges 9%, so some Indian tax may be lost.</li>
          <li><strong>Free zone companies</strong> at the 0% rate should check whether Indian income qualifies. A company that pays no tax can still be a treaty resident, but expect more questions.</li>
        </ul>

        <h2 id="ppt" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The purpose test and substance</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The treaty is changed by the OECD&apos;s multilateral instrument. If getting the treaty rate was one of the main purposes of a setup, India can refuse it. The treaty also has its own limit on benefits for companies set up mainly to use it.</p>

        <p className="text-gray-600 leading-relaxed mb-4">A trading group that has run from Dubai for ten years and adds an Indian company is in a strong position. A new free zone company with no staff, placed between an Indian business and its Indian owners, is in a weak one.</p>

        <h2 id="example" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Worked example: ₹1 crore of dividend</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">With the treaty</th><th scope="col" className="border border-gray-300 p-3 text-left">Without</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend declared</th><td className="border border-gray-300 p-3">₹1,00,00,000</td><td className="border border-gray-300 p-3">₹1,00,00,000</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian tax</th><td className="border border-gray-300 p-3">₹10,00,000</td><td className="border border-gray-300 p-3">₹20,80,000</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Received in the UAE</th><td className="border border-gray-300 p-3">₹90,00,000</td><td className="border border-gray-300 p-3">₹79,20,000</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The second column uses 20% plus 4% cess. A surcharge is added when the income is above ₹1 crore. One missing certificate costs ₹10.8 lakh here.</p>

        <h2 id="exit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Selling the Indian company</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India taxes the gain. For unlisted shares held more than 24 months the rate is 12.5% plus surcharge and cess. The treaty does not reduce it. The buyer deducts the tax when paying. UAE tax on the gain may be exempt under the participation exemption. Plan this before you choose a UAE holding company, because moving the shares later is itself a taxable event.</p>

        <GuideServiceBox path="/uae-to-india/india-uae-dtaa" />

        <GuideCTA title={"Paying a Dividend or Fee to Dubai?"} description={"Tell us the amount and the UAE company. We will confirm the rate, the papers and the filing before the bank pays."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment"]} />
        <GuideSources sources={[
          { label: "Income Tax Department: India-UAE treaty, synthesised text", href: "https://www.incometaxindia.gov.in/w/uae-synthesised-text-1" },
          { label: "UAE Federal Tax Authority", href: "https://tax.gov.ae/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Paying a Dividend or Fee to Dubai?"} description={"Tell us the amount and the UAE company. We will confirm the rate, the papers and the filing before the bank pays."} />
    </main>
  )
}
