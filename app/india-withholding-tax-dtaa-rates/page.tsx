import { RuleSources } from "@/components/guide/RuleSources"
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

const PAGE_URL = "https://www.theaucorp.com/india-withholding-tax-dtaa-rates"

const toc = [
  { id: "rates", label: "DTAA rates by country" },
  { id: "domestic", label: "The rate without a treaty" },
  { id: "example", label: "What the treaty saves: a worked example" },
  { id: "papers", label: "Papers the foreign company must give first" },
  { id: "payer", label: "What the Indian company does" },
  { id: "traps", label: "Four mistakes that cost money" },
  { id: "guides", label: "Read the guide for your country" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the withholding tax rate in India for foreign companies?", a: "About 20.8% to 21.84% on dividends, interest, royalties and technical service fees, including surcharge and cess. A tax treaty usually reduces it to between 5% and 15%." },
  { q: "Do surcharge and cess apply on DTAA rates?", a: "Normally no. The treaty rate is a ceiling on the Indian tax, so it is applied without adding surcharge and cess. They apply only to the domestic rate." },
  { q: "Is a PAN needed to claim the treaty rate?", a: "Usually not, if the foreign company gives its residency certificate, tax number, address and contact details. Form 41 can be filed online without a PAN." },
  { q: "What is Form 41 in India?", a: "It is the statement a non-resident files to claim a tax treaty. It replaced Form 10F when the Income-tax Act, 2025 started on 1 April 2026." },
  { q: "Is tax withheld on payment for goods bought from the parent?", a: "Usually not, if the parent has no permanent establishment in India. The sale is business income of the parent. The customs value and the transfer price still need support." },
  { q: "Can the parent get credit for Indian tax at home?", a: "Often yes, up to the home tax on the same income. Where the home country exempts dividends, the Indian tax may be a final cost." },
]

const relatedCards = [
  { title: "Taxes an Indian subsidiary pays", desc: "Company tax, GST and salary tax on one page.", href: "/taxes-for-indian-subsidiary" },
  { title: "Corporate tax, GST and transfer pricing", desc: "The service: returns, treaty opinions and forms.", href: "/corporate-tax-gst-transfer-pricing" },
  { title: "Loan from the parent company", desc: "RBI rules and tax on the interest.", href: "/parent-company-loan-ecb-india" },
  { title: "Seconded staff: GST and tax", desc: "When a salary recharge is taxed.", href: "/secondment-to-india-gst-tax" },
  { title: "Repatriating profits to the USA", desc: "Dividends, fees, buy-back and liquidation.", href: "/usa-to-india/repatriating-profits" },
  { title: "Place of effective management", desc: "When a foreign company becomes tax resident in India.", href: "/place-of-effective-management-india" },
]

export default function IndiaWithholdingTaxDtaaRatesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"India Withholding Tax and DTAA Rates by Country"}
        description={"India withholding tax on dividends, interest, royalties and service fees: the 2026 domestic rate, treaty rates for 30 countries and the forms to file."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Withholding Tax and DTAA Rates" }]} />

      <GuideHero
        eyebrow={"Withholding tax and treaties"}
        title={"India Withholding Tax and DTAA Rates by Country"}
        updated="22 December 2026"
        answer={<>India withholds about 20% to 22% on dividends, interest, royalties and technical service fees paid to a foreign company. A tax treaty (DTAA) usually cuts this to between 5% and 15%. The foreign company must give its tax residency certificate and Form 41 before the payment. The Indian company then deducts the tax, files Form 145 and, in most taxable cases, gets a Chartered Accountant&apos;s certificate in Form 146 before the bank sends the money.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="rates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">DTAA rates by country</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Rates are the highest India can charge under each treaty when the recipient qualifies.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Parent or lender in</th><th scope="col" className="border border-gray-300 p-3 text-left">Dividends</th><th scope="col" className="border border-gray-300 p-3 text-left">Interest</th><th scope="col" className="border border-gray-300 p-3 text-left">Royalties</th><th scope="col" className="border border-gray-300 p-3 text-left">Technical service fees</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Australia</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">10% equipment, 15% other</td><td className="border border-gray-300 p-3">10% or 15%, by type</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Austria</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Belgium</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">10% banks, 15% other</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Canada</th><td className="border border-gray-300 p-3">15% from a 10% holding, else 25%</td><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">10% to 20%</td><td className="border border-gray-300 p-3">10% to 20%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">China</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Denmark</th><td className="border border-gray-300 p-3">15% from a 25% holding, else 25%</td><td className="border border-gray-300 p-3">10% banks, 15% other</td><td className="border border-gray-300 p-3">20%</td><td className="border border-gray-300 p-3">20%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Finland</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">France</th><td className="border border-gray-300 p-3">10% (new protocol pending)</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Germany</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hong Kong</th><td className="border border-gray-300 p-3">5%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ireland</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Israel</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Italy</th><td className="border border-gray-300 p-3">15% from a 10% holding, else 25%</td><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">20%</td><td className="border border-gray-300 p-3">20%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Japan</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Malaysia</th><td className="border border-gray-300 p-3">5%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Netherlands</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%, only if know-how is passed on</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">New Zealand</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Norway</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Poland</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Russia</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Saudi Arabia</th><td className="border border-gray-300 p-3">5%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">No article: usually business profit</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Singapore</th><td className="border border-gray-300 p-3">10% from a 25% holding, else 15%</td><td className="border border-gray-300 p-3">10% banks, 15% other</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%, only if know-how is passed on</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">South Korea</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Spain</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sweden</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Switzerland</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Taiwan</th><td className="border border-gray-300 p-3">12.5%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UAE</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">5% banks, 12.5% other</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">No article: usually business profit</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UK</th><td className="border border-gray-300 p-3">10%, or 15% for some property vehicles</td><td className="border border-gray-300 p-3">10% banks, 15% other</td><td className="border border-gray-300 p-3">10% equipment, 15% other</td><td className="border border-gray-300 p-3">15%, only if know-how is passed on</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">USA</th><td className="border border-gray-300 p-3">15% from 10% of votes, else 25%</td><td className="border border-gray-300 p-3">10% banks, 15% other</td><td className="border border-gray-300 p-3">10% equipment, 15% other</td><td className="border border-gray-300 p-3">15%, only if know-how is passed on</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Where a treaty rate is higher than the Indian domestic rate, you use the domestic rate. A 25% treaty rate is therefore rarely paid.</p>

        <h2 id="domestic" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The rate without a treaty</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A foreign company with no treaty, or without the right papers, pays the domestic rate.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Income of the foreign company in the year</th><th scope="col" className="border border-gray-300 p-3 text-left">Rate on dividends, interest, royalties and technical fees</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Up to ₹1 crore</th><td className="border border-gray-300 p-3">20.8%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Above ₹1 crore, up to ₹10 crore</th><td className="border border-gray-300 p-3">21.216%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Above ₹10 crore</th><td className="border border-gray-300 p-3">21.84%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">These figures are 20% tax plus surcharge and the 4% cess. A treaty rate is normally applied as it stands, with no surcharge or cess on top.</p>

        <h2 id="example" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the treaty saves: a worked example</h2>
        <p className="text-gray-600 leading-relaxed mb-4">An Indian subsidiary owes a US parent a software royalty of ₹1 crore.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Without treaty papers</th><th scope="col" className="border border-gray-300 p-3 text-left">With treaty papers</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Rate</th><td className="border border-gray-300 p-3">20.8%</td><td className="border border-gray-300 p-3">15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax deducted in India</th><td className="border border-gray-300 p-3">₹20.8 lakh</td><td className="border border-gray-300 p-3">₹15 lakh</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sent to the parent</th><td className="border border-gray-300 p-3">₹79.2 lakh</td><td className="border border-gray-300 p-3">₹85 lakh</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Watch the wording of your contract.</strong> If it says the fee is &quot;net of Indian taxes&quot;, the Indian company bears the tax. At 10%, a net fee of ₹100 becomes a gross cost of ₹111.11.</p>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Papers the foreign company must give first</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Tax residency certificate</strong> from its own tax office, covering the period of the payment. US companies use IRS Form 6166.</li>
          <li><strong>Form 41</strong>, filed online. It replaced Form 10F. A company without an Indian PAN can still file it.</li>
          <li><strong>A no-permanent-establishment statement</strong>, saying that the income is not linked to a fixed base in India.</li>
          <li><strong>A beneficial owner statement</strong>, saying the money is not simply passed on to someone else.</li>
          <li><strong>The contract and invoice.</strong></li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">No papers on the payment date means the domestic rate. The parent can claim a refund, but it must file an Indian return and wait.</p>

        <h2 id="payer" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the Indian company does</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Decide what the payment is: dividend, interest, royalty, technical fee or ordinary business income.</li>
          <li>Compare the domestic and treaty rates and use the lower one.</li>
          <li>Deduct the tax when the amount is credited or paid, whichever comes first (Section 393 of the Income-tax Act, 2025, which replaced Section 195).</li>
          <li>Get <strong>Form 146</strong> from a Chartered Accountant where it is needed. It replaced Form 15CB.</li>
          <li>File <strong>Form 145</strong> online. It replaced Form 15CA. A wrong or missing form can cost up to ₹1 lakh.</li>
          <li>Give both to the bank, which sends the money.</li>
          <li>Deposit the tax and file the quarterly statement in <strong>Form 144</strong>. Give the parent its certificate, so it can claim credit at home.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Since 1 October 2026 the reporting asks for the recipient&apos;s residency certificate, tax number and address abroad. Collect these with the contract.</p>

        <h2 id="traps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Four mistakes that cost money</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Treating every service as taxable.</strong> Under the US, UK, Singapore and Dutch treaties, a support service is taxed as a technical fee only if it leaves know-how behind. Many head office charges do not.</li>
          <li><strong>Using 5% for a Dutch, French or Swiss parent.</strong> India&apos;s Supreme Court closed that route in 2023. The French protocol signed in 2026 brings 5% for holdings of 10% or more, but only once it is in force.</li>
          <li><strong>Using a holding company with no people or decisions.</strong> The tax office can refuse the treaty rate if the main purpose was to obtain it.</li>
          <li><strong>Forgetting GST.</strong> Services from abroad are also taxed at 18% under <Link href="/taxes-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">reverse charge</Link>, though the Indian company usually claims it back.</li>
        </ul>

        <h2 id="guides" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Read the guide for your country</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Each guide covers the credit you get at home and the certificate your tax office issues: <Link href="/usa-to-india/tax-and-social-security-treaties/dtaa-withholding-rates" className="text-blue-800 font-semibold hover:underline">USA</Link>, <Link href="/uk-to-india/india-uk-dtaa" className="text-blue-800 font-semibold hover:underline">UK</Link>, <Link href="/spain-to-india/india-spain-dtaa" className="text-blue-800 font-semibold hover:underline">Spain</Link>, <Link href="/uae-to-india/india-uae-dtaa" className="text-blue-800 font-semibold hover:underline">UAE</Link>, <Link href="/netherlands-to-india" className="text-blue-800 font-semibold hover:underline">Netherlands</Link>, <Link href="/france-to-india" className="text-blue-800 font-semibold hover:underline">France</Link>, <Link href="/switzerland-to-india" className="text-blue-800 font-semibold hover:underline">Switzerland</Link>, <Link href="/canada-to-india" className="text-blue-800 font-semibold hover:underline">Canada</Link>, <Link href="/south-korea-to-india" className="text-blue-800 font-semibold hover:underline">South Korea</Link>, <Link href="/taiwan-to-india" className="text-blue-800 font-semibold hover:underline">Taiwan</Link>, <Link href="/austria-to-india" className="text-blue-800 font-semibold hover:underline">Austria</Link>, <Link href="/italy-to-india" className="text-blue-800 font-semibold hover:underline">Italy</Link>, <Link href="/belgium-to-india" className="text-blue-800 font-semibold hover:underline">Belgium</Link>, <Link href="/ireland-to-india" className="text-blue-800 font-semibold hover:underline">Ireland</Link>, <Link href="/sweden-to-india" className="text-blue-800 font-semibold hover:underline">Sweden</Link>, <Link href="/denmark-to-india" className="text-blue-800 font-semibold hover:underline">Denmark</Link>, <Link href="/norway-to-india" className="text-blue-800 font-semibold hover:underline">Norway</Link>, <Link href="/finland-to-india" className="text-blue-800 font-semibold hover:underline">Finland</Link>, <Link href="/poland-to-india" className="text-blue-800 font-semibold hover:underline">Poland</Link>, <Link href="/israel-to-india" className="text-blue-800 font-semibold hover:underline">Israel</Link>, <Link href="/new-zealand-to-india" className="text-blue-800 font-semibold hover:underline">New Zealand</Link>, <Link href="/malaysia-to-india" className="text-blue-800 font-semibold hover:underline">Malaysia</Link> and <Link href="/saudi-arabia-to-india" className="text-blue-800 font-semibold hover:underline">Saudi Arabia</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Not Sure Which Rate Applies?"} description={"Send us the contract, the amount and the country of the recipient. We will tell you the rate, the papers to collect and the forms to file."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["treaty-usa", "treaty-uk", "treaty-hong-kong"]} />
        <GuideSources sources={[
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Not Sure Which Rate Applies?"} description={"Send us the contract, the amount and the country of the recipient. We will tell you the rate, the papers to collect and the forms to file."} />
    </main>
  )
}
