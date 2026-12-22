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

const PAGE_URL = "https://www.theaucorp.com/taxes-for-indian-subsidiary"

const toc = [
  { id: "table", label: "All the taxes in one table" },
  { id: "regime", label: "Concessional or normal regime?" },
  { id: "advance", label: "Paying during the year" },
  { id: "tds", label: "Tax you deduct from others" },
  { id: "gst", label: "GST in five points" },
  { id: "dividends", label: "Dividend tax by country of the parent" },
  { id: "tp", label: "Dealings with the parent" },
  { id: "not", label: "What is not taxed" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the corporate tax rate in 2026-27?", a: "25.17% under the concessional regime. Under the normal regime it is 25% or 30% plus surcharge and cess, depending on turnover." },
  { q: "Is there a tax holiday?", a: "Not for ordinary companies. Recognised start-ups can apply for three tax-free years within their first ten, and units in GIFT City have their own holiday. The 15% rate for new factories closed to plants starting after 31 March 2024." },
  { q: "Is money from the parent taxed?", a: "Share capital and loans are not income. Payment for services is income, and the company pays tax on the profit part." },
  { q: "Does the subsidiary pay tax if it makes a loss?", a: "No corporate tax under the concessional regime. Losses can be carried forward for eight years if the return is filed on time." },
  { q: "Does the parent have to file an Indian tax return?", a: "It depends on the income and the tax deducted. A parent that relied on a treaty rate, or received fees, should check each year." },
  { q: "When is the first tax return due?", a: "By 31 October after the first 31 March, or 30 November if there were dealings with the foreign parent, which is almost always." },
]

const relatedCards = [
  { title: "Tax service", desc: "Returns, GST and transfer pricing.", href: "/corporate-tax-gst-transfer-pricing" },
  { title: "Compliance calendar", desc: "All dates in one place.", href: "/compliance-calendar" },
  { title: "Annual running cost", desc: "What the work costs each year.", href: "/annual-cost-of-running-a-subsidiary-in-india" },
  { title: "Subsidiary or branch", desc: "Why a branch pays 35%.", href: "/subsidiary-vs-branch-vs-liaison-office-vs-llp" },
  { title: "Withholding tax and treaty rates", desc: "Dividends, interest, royalties and fees for 30 countries.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "GST on exports and refunds", desc: "LUT, five tests and an example.", href: "/gst-lut-export-refund-india" },
]

export default function TaxesForIndianSubsidiaryPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Taxes an Indian Subsidiary Pays: Rates and Dates for 2026-27"}
        description={"Corporate tax at 25.17%, GST, tax deducted at source, dividend tax by country and transfer pricing: what an Indian subsidiary pays, and when."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Taxes" }]} />

      <GuideHero
        eyebrow={"Tax in India"}
        title={"Taxes an Indian Subsidiary Pays: Rates and Dates for 2026-27"}
        updated="22 December 2026"
        answer={<>An Indian subsidiary pays corporate tax of about 25.17% on its profit if it chooses the concessional regime. It also charges and pays GST, usually 18% on services, and deducts tax from salaries, rent, fees and payments abroad. When it pays a dividend, it deducts 10% to 15% for most treaty countries. Dealings with the parent must be at a market price and are reported each year.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="table" className="text-2xl font-bold text-gray-900 mt-12 mb-4">All the taxes in one table</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Tax</th><th scope="col" className="border border-gray-300 p-3 text-left">Rate</th><th scope="col" className="border border-gray-300 p-3 text-left">Who bears it</th><th scope="col" className="border border-gray-300 p-3 text-left">When</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Corporate tax, concessional regime</th><td className="border border-gray-300 p-3">22% plus 10% surcharge and 4% cess = 25.17%</td><td className="border border-gray-300 p-3">The company</td><td className="border border-gray-300 p-3">Four advance payments; return by 31 October or 30 November</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Corporate tax, normal regime</th><td className="border border-gray-300 p-3">25% or 30%, plus surcharge and cess</td><td className="border border-gray-300 p-3">The company</td><td className="border border-gray-300 p-3">Same</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Minimum alternate tax</th><td className="border border-gray-300 p-3">14% of book profit plus surcharge and cess; normal regime only</td><td className="border border-gray-300 p-3">The company</td><td className="border border-gray-300 p-3">With corporate tax</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST</th><td className="border border-gray-300 p-3">Mostly 18% on services; 5%, 18% or 40% on goods</td><td className="border border-gray-300 p-3">The customer, less credits</td><td className="border border-gray-300 p-3">Monthly or quarterly</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax deducted at source</th><td className="border border-gray-300 p-3">Depends on the payment</td><td className="border border-gray-300 p-3">The person paid</td><td className="border border-gray-300 p-3">Pay by the 7th of the next month</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend withholding</th><td className="border border-gray-300 p-3">20% plus surcharge and cess, or the treaty rate</td><td className="border border-gray-300 p-3">The shareholder</td><td className="border border-gray-300 p-3">Before payment</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Customs duty</th><td className="border border-gray-300 p-3">By product code</td><td className="border border-gray-300 p-3">The importer</td><td className="border border-gray-300 p-3">At import</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">Small fixed amount, some states</td><td className="border border-gray-300 p-3">Employee, company or both</td><td className="border border-gray-300 p-3">Monthly or yearly</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Stamp duty</th><td className="border border-gray-300 p-3">By state and document</td><td className="border border-gray-300 p-3">The company</td><td className="border border-gray-300 p-3">On share issues, leases, contracts</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The financial year runs from 1 April to 31 March. The Income-tax Act, 2025 has applied since 1 April 2026, with new section and form numbers.</p>

        <h2 id="regime" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Concessional or normal regime?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Concessional</th><th scope="col" className="border border-gray-300 p-3 text-left">Normal</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Rate</th><td className="border border-gray-300 p-3">25.17% whatever the profit</td><td className="border border-gray-300 p-3">25% if turnover was up to ₹400 crore in the reference year, otherwise 30%, plus surcharge and cess</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Minimum alternate tax</th><td className="border border-gray-300 p-3">None</td><td className="border border-gray-300 p-3">Applies</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Special deductions</th><td className="border border-gray-300 p-3">Most are given up</td><td className="border border-gray-300 p-3">Allowed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Going back</th><td className="border border-gray-300 p-3">Not possible once chosen</td><td className="border border-gray-300 p-3">You can move to the concessional regime</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Most service subsidiaries choose the concessional regime in the first return, because they have few special deductions. The choice is made on a form before the due date. Miss the date and that year is taxed under the normal rules.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Example</h3>

        <p className="text-gray-600 leading-relaxed mb-4">Profit of ₹50 lakh under the concessional regime: tax ₹11,00,000, surcharge ₹1,10,000, cess ₹48,400. Total ₹12,58,400.</p>

        <h2 id="advance" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Paying during the year</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">By</th><th scope="col" className="border border-gray-300 p-3 text-left">Share of the year&apos;s tax paid</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">15 June</th><td className="border border-gray-300 p-3">15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">15 September</th><td className="border border-gray-300 p-3">45%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">15 December</th><td className="border border-gray-300 p-3">75%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">15 March</th><td className="border border-gray-300 p-3">100%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Interest is charged on a shortfall. A subsidiary that bills the parent at cost plus a margin can forecast its profit closely, so interest is avoidable.</p>

        <h2 id="tds" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax you deduct from others</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment</th><th scope="col" className="border border-gray-300 p-3 text-left">Usual rate</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Salary</th><td className="border border-gray-300 p-3">The employee&apos;s own tax rate</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional fees</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical services and call centres</th><td className="border border-gray-300 p-3">2%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Contractors</th><td className="border border-gray-300 p-3">1% for individuals, 2% for companies</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Office rent</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Machinery rent</th><td className="border border-gray-300 p-3">2%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Payments abroad</th><td className="border border-gray-300 p-3">Treaty rate with papers, otherwise the domestic rate</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Each payment has a yearly limit below which nothing is deducted. If you forget to deduct, the company pays the tax with interest, and part of the expense can be disallowed. Payments abroad need Form 145, and often Form 146 from a Chartered Accountant, before the bank sends the money.</p>

        <h2 id="gst" className="text-2xl font-bold text-gray-900 mt-12 mb-4">GST in five points</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Register when turnover passes the limit (₹20 lakh for services in most states), or earlier if a special rule applies.</li>
          <li><strong>Services to the parent</strong> can be exports with no GST, if payment comes in foreign currency and the other conditions are met. File a letter of undertaking each year first.</li>
          <li>If the Indian company only finds customers for the parent, it may be an intermediary. The rules for intermediaries have changed, so check the current position before you invoice.</li>
          <li><strong>Services from the parent</strong> are taxed in India under reverse charge. The Indian company pays 18% and usually claims it back.</li>
          <li>Credits depend on suppliers filing correctly. Match them every month.</li>
        </ol>

        <h2 id="dividends" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Dividend tax by country of the parent</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Parent in</th><th scope="col" className="border border-gray-300 p-3 text-left">Treaty rate on dividends</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Germany, Japan, Netherlands, France, Switzerland, UAE</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UK</th><td className="border border-gray-300 p-3">10%, or 15% for some property vehicles</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Singapore</th><td className="border border-gray-300 p-3">10% from a 25% holding, otherwise 15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hong Kong</th><td className="border border-gray-300 p-3">5%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">USA</th><td className="border border-gray-300 p-3">15% from 10% of votes, otherwise 25%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Canada</th><td className="border border-gray-300 p-3">15% from a 10% holding, otherwise 25%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Australia, South Korea, Spain</th><td className="border border-gray-300 p-3">15%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The parent needs a residence certificate and Form 41 before payment. Where the treaty rate is higher than the domestic one, the lower applies.</p>

        <h2 id="tp" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Dealings with the parent</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Service charges, loans, royalties, recharged salaries and even free guarantees must be priced as between strangers. The company:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>signs a contract before the work starts,</li>
          <li>keeps a price study every year,</li>
          <li>files <strong>Form 48</strong>, signed by a Chartered Accountant, by 31 October. There is no small-amount exemption for this form.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Read <Link href="/usa-to-india/transfer-pricing" className="text-blue-800 font-semibold hover:underline">transfer pricing for US-owned subsidiaries</Link> for methods and examples.</p>

        <h2 id="not" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What is not taxed</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Money received for shares.</strong> It is capital. The former &quot;angel tax&quot; on share premium has ended.</li>
          <li><strong>A loan from the parent.</strong> Only the interest has a tax effect.</li>
          <li><strong>Reimbursement at cost with proof</strong> may not be income, but officers check for hidden services.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Want a Tax Estimate for Your Indian Company?"} description={"Send us your plan for the first year. We will estimate profit tax, GST and dividend tax, with the dates."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["cgst", "igst", "companies"]} />
        <GuideSources sources={[
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
          { label: "PwC: India corporate tax summary", href: "https://taxsummaries.pwc.com/india/corporate" },
          { label: "Income Tax Department: treaty rate table", href: "https://www.incometaxindia.gov.in/w/withholding-tax-rates" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Want a Tax Estimate for Your Indian Company?"} description={"Send us your plan for the first year. We will estimate profit tax, GST and dividend tax, with the dates."} />
    </main>
  )
}
