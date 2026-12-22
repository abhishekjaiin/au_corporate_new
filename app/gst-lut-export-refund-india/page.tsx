import { RuleSources } from "@/components/guide/RuleSources"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/gst-lut-export-refund-india"

const toc = [
  { id: "tests", label: "Five tests for an export of services" },
  { id: "intermediary", label: "Good news for sales support teams" },
  { id: "lut", label: "How to file the LUT" },
  { id: "refund", label: "Getting your input GST back: an example" },
  { id: "claim", label: "How to claim the refund" },
  { id: "time", label: "Two clocks for one payment" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is an LUT in GST?", a: "A letter of undertaking. It lets an exporter invoice without charging GST. It is filed online in Form RFD-11 for each financial year." },
  { q: "Is an LUT needed every year?", a: "Yes. Each one covers a single financial year and ends on 31 March, so file the next before 1 April." },
  { q: "What if we forgot to file the LUT?", a: "File it now. Officers often accept a late LUT for exports already made, since the lapse is procedural, but this is at their discretion. The other route is to pay the tax and claim it back." },
  { q: "Can an Indian branch export services to its head office?", a: "Not for GST. A branch and its head office are one legal person, so this is not treated as an export of services." },
  { q: "Is GST registration needed if we only export?", a: "A service company must register once turnover passes ₹20 lakh in most states. Registering earlier lets you claim back GST on costs." },
  { q: "Does payment in rupees count as an export?", a: "It can, where the RBI permits rupee settlement. Check the payment route with your bank before you invoice." },
]

const relatedCards = [
  { title: "Corporate tax, GST and transfer pricing", desc: "LUT, returns and refunds done for you.", href: "/corporate-tax-gst-transfer-pricing" },
  { title: "Taxes a subsidiary pays", desc: "GST in five points and more.", href: "/taxes-for-indian-subsidiary" },
  { title: "Import export code", desc: "When a service exporter needs one.", href: "/import-export-code-india" },
  { title: "GST for foreign software sellers", desc: "Selling into India from abroad.", href: "/oidar-gst-registration-india" },
  { title: "GCC setup in India", desc: "Centres that serve one parent.", href: "/gcc-setup-india" },
  { title: "Seconded staff: GST and tax", desc: "GST on salary recharges.", href: "/secondment-to-india-gst-tax" },
]

export default function GstLutExportRefundIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"GST on Service Exports from India: LUT and Refund"}
        description={"An Indian subsidiary can bill its foreign parent without GST. The five export tests, the yearly LUT, a refund worked example and the payment deadlines."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "GST LUT and Refund" }]} />

      <GuideHero
        eyebrow={"GST on exports"}
        title={"GST on Service Exports from India: LUT and Refund"}
        updated="22 December 2026"
        answer={<>When an Indian subsidiary bills its foreign parent for services, no GST is charged if the sale counts as an export. The company files a letter of undertaking (LUT) once a year in Form RFD-11 and invoices at zero tax. It can then claim back the GST it paid on rent, software and other costs. The payment must arrive in foreign currency, or in rupees where the RBI allows it. The refund must be claimed within two years.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="tests" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Five tests for an export of services</h2>
        <p className="text-gray-600 leading-relaxed mb-4">All five must be met. If one fails, the invoice carries 18% GST.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Test</th><th scope="col" className="border border-gray-300 p-3 text-left">For a subsidiary billing its parent</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The supplier is in India</th><td className="border border-gray-300 p-3">Met</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The customer is outside India</th><td className="border border-gray-300 p-3">Met, if the contract and invoice name the foreign company</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The place of supply is outside India</th><td className="border border-gray-300 p-3">Usually met. Check work done on goods in India, events and property</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Payment comes in foreign currency, or in rupees as the RBI allows</th><td className="border border-gray-300 p-3">Met with a bank receipt. Setting off balances needs care</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Supplier and customer are not just two offices of one legal person</th><td className="border border-gray-300 p-3">Met by a subsidiary. <strong>Not met by a branch</strong> billing its own head office</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The last test is a real advantage of a subsidiary. The government confirmed in 2021 that a subsidiary and its foreign parent are separate persons.</p>

        <h2 id="intermediary" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Good news for sales support teams</h2>
        <p className="text-gray-600 leading-relaxed mb-4">For years, an Indian company that found customers or arranged sales for its parent was called an intermediary. The service was treated as supplied in India and taxed at 18%. The Finance Act, 2026 removed that rule. For invoices from 30 March 2026, such services can be exports if the other tests are met.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Older invoices stay under the old rule. If you have an open dispute, do not assume it has ended.</p>

        <h2 id="lut" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to file the LUT</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Log in to the GST portal and open Form <strong>RFD-11</strong> under user services.</li>
          <li>Choose the financial year, April to March.</li>
          <li>Accept the three undertakings and enter two witnesses.</li>
          <li>Sign with a digital signature or Aadhaar code.</li>
          <li>Save the reference number and print it on every export invoice.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">File it in March for the next year. The portal charges no fee. A company prosecuted for tax evasion above ₹2.5 crore cannot use an LUT and must give a bond.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Write this on the invoice: &quot;Supply meant for export under letter of undertaking without payment of integrated tax.&quot;</p>

        <h2 id="refund" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Getting your input GST back: an example</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A software subsidiary sells only to its parent. In one quarter:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Amount</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Export sales</th><td className="border border-gray-300 p-3">₹3 crore</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Office rent, software and professional fees</th><td className="border border-gray-300 p-3">₹40 lakh</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST paid on them at 18%</th><td className="border border-gray-300 p-3">₹7.2 lakh</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Refund it can claim</th><td className="border border-gray-300 p-3">₹7.2 lakh</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If a fifth of its sales were to Indian customers, only the export share would be refunded: 80% of ₹7.2 lakh, or ₹5.76 lakh. The rest pays the GST due on Indian sales.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Staff cars, meals and some other costs give no credit, so they give no refund. From 1 November 2026 the formula also takes in credit on capital goods, with a declaration. Ask for this if you bought equipment.</p>

        <h2 id="claim" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to claim the refund</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>File all GST returns for the period.</li>
          <li>Match the credit with what your suppliers reported. Unmatched credit is refused.</li>
          <li>Prepare the invoice list with bank receipt numbers for each payment.</li>
          <li>File Form <strong>RFD-01</strong> on the portal within two years of the relevant date.</li>
          <li>Reply quickly if the officer sends a query.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Low-risk claims can get 90% first and the rest after checking. If the refund takes more than 60 days, interest at 6% is due. A quarterly claim keeps the work small.</p>

        <h2 id="time" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two clocks for one payment</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Clock</th><th scope="col" className="border border-gray-300 p-3 text-left">Limit</th><th scope="col" className="border border-gray-300 p-3 text-left">If you miss it</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">RBI rules</th><td className="border border-gray-300 p-3">Money within 9 months of the invoice, or 12 months if billed in rupees</td><td className="border border-gray-300 p-3">Ask the bank to extend. After a year overdue, new exports may need advance payment</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST rules</th><td className="border border-gray-300 p-3">Money within 1 year of the invoice</td><td className="border border-gray-300 p-3">Pay the GST with interest. It can be claimed back once the money arrives</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The RBI limit dates from 1 October 2026. Many older guides still say 15 months. Service exporters now also declare each month&apos;s exports to the bank within 30 days of the month end. Put a payment term of 30 or 60 days in the parent&apos;s contract and both clocks look after themselves.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Is Your GST Refund Stuck or Never Claimed?"} description={"Send us your last four GST returns. We will estimate what you can claim and check the two-year limit for each period."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["cgst", "igst"]} />
        <GuideSources sources={[
          { label: "GST portal", href: "https://www.gst.gov.in/" },
          { label: "GST Council: Circular 161/17/2021 on exports by a subsidiary", href: "https://gstcouncil.gov.in/sites/default/files/2024-06/circular_20no._20161_14_2021_gst.pdf" },
          { label: "RBI: Export and Import of Goods and Services Regulations, 2026", href: "https://www.rbi.org.in/Scripts/BS_FemaNotifications.aspx?Id=13277" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Is Your GST Refund Stuck or Never Claimed?"} description={"Send us your last four GST returns. We will estimate what you can claim and check the two-year limit for each period."} />
    </main>
  )
}
