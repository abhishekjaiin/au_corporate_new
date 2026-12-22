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

const PAGE_URL = "https://www.theaucorp.com/how-to-close-an-indian-subsidiary"

const toc = [
  { id: "ways", label: "The three ways compared" },
  { id: "choose", label: "Which one fits you?" },
  { id: "clear", label: "What to clear first" },
  { id: "strike", label: "Strike-off step by step" },
  { id: "liquidation", label: "Voluntary liquidation in short" },
  { id: "money", label: "Getting the last money out" },
  { id: "after", label: "After closing" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How long does strike-off take?", a: "Usually three to six months after filing Form STK-2. Clearing old filings before that can take longer than the process itself." },
  { q: "What if we never traded?", a: "A company that did not start business within one year of incorporation can apply for strike-off. It still needs its yearly filings up to date." },
  { q: "Can directors be held liable later?", a: "Yes. Liability for earlier acts continues, and each director signs an indemnity. The tribunal can also restore the company if a creditor was left unpaid." },
  { q: "Can we simply stop filing?", a: "No. Fees grow daily, directors can be disqualified for five years after three years of missed filings, and the parent may face trouble on its next Indian investment." },
  { q: "Do we need to come to India?", a: "Usually not. Affidavits are signed before a notary at home, with an apostille or Indian mission stamp." },
  { q: "What happens to a branch or liaison office?", a: "It closes through the bank, with an auditor's certificate and tax papers, not through strike-off." },
]

const relatedCards = [
  { title: "Exit from the UK side", desc: "Tax and options for a UK parent.", href: "/uk-to-india/exit-and-restructuring" },
  { title: "Exit from the US side", desc: "Restructuring and exit for US parents.", href: "/usa-to-india/restructuring-and-exit" },
  { title: "Ending employment", desc: "Notice, pay and forms.", href: "/terminating-employees-in-india" },
  { title: "Fix missed filings", desc: "Clean up before you close.", href: "/switch-compliance-provider-india" },
  { title: "Merging group companies", desc: "When joining is better than closing.", href: "/merger-of-indian-group-companies" },
  { title: "Compounding and late filings", desc: "Clear old RBI gaps first.", href: "/fema-compounding-late-filing" },
]

export default function HowToCloseAnIndianSubsidiaryPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"How to Close an Indian Subsidiary: Strike-Off, Liquidation or Sale"}
        description={"Three ways to close an Indian subsidiary: strike-off, voluntary liquidation or sale. Conditions, time, cost, tax, staff and getting the last money out."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Closing a Subsidiary" }]} />

      <GuideHero
        eyebrow={"Closing down"}
        title={"How to Close an Indian Subsidiary: Strike-Off, Liquidation or Sale"}
        updated="22 December 2026"
        answer={<>There are three ways. A company with no business for two financial years and no debts can be struck off with Form STK-2, for a government fee of ₹10,000, usually in three to six months. A company with assets or recent trade goes through voluntary liquidation, often a year or more. Or you sell the shares and the buyer keeps the company.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="ways" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The three ways compared</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Strike-off</th><th scope="col" className="border border-gray-300 p-3 text-left">Voluntary liquidation</th><th scope="col" className="border border-gray-300 p-3 text-left">Sale of shares</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Use it when</th><td className="border border-gray-300 p-3">No business for two financial years, no debts, no assets left</td><td className="border border-gray-300 p-3">The company traded recently, or has assets, staff or contracts</td><td className="border border-gray-300 p-3">Someone wants the licence, team or contracts</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who decides</th><td className="border border-gray-300 p-3">Directors, with 75% of shareholders by value</td><td className="border border-gray-300 p-3">Shareholders, and creditors if there are debts</td><td className="border border-gray-300 p-3">Parent and buyer</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who runs it</th><td className="border border-gray-300 p-3">Registrar of Companies</td><td className="border border-gray-300 p-3">A licensed insolvency professional as liquidator</td><td className="border border-gray-300 p-3">The buyer</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Government fee</th><td className="border border-gray-300 p-3">₹10,000</td><td className="border border-gray-300 p-3">Tribunal and publication costs</td><td className="border border-gray-300 p-3">Stamp duty on the transfer</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional cost</th><td className="border border-gray-300 p-3">Low: accounts, affidavits, form</td><td className="border border-gray-300 p-3">Highest: liquidator, valuations, notices</td><td className="border border-gray-300 p-3">Depends on due diligence</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Usual time</th><td className="border border-gray-300 p-3">3 to 6 months after filing</td><td className="border border-gray-300 p-3">A year or more</td><td className="border border-gray-300 p-3">2 to 4 months</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Risk afterwards</th><td className="border border-gray-300 p-3">The company can be restored if someone was not paid</td><td className="border border-gray-300 p-3">Lowest</td><td className="border border-gray-300 p-3">Whatever you promised the buyer</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="choose" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Which one fits you?</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Is there a buyer, even inside your group or your local team?</strong> Sell. It is the quickest clean exit.</li>
          <li><strong>Has there been any business in the last two financial years?</strong> If yes, strike-off is not open to you yet. Choose liquidation, or stop trading and wait.</li>
          <li><strong>Did the company never start business?</strong> It can apply for strike-off if it did not begin within one year of incorporation.</li>
          <li><strong>Is there cash of more than small amounts?</strong> Pay it out first, by dividend, buy-back or capital reduction. Strike-off needs a company with nothing in it.</li>
          <li><strong>Might you come back within a few years?</strong> Ask for dormant status instead. Filings become lighter and the company stays alive.</li>
        </ol>

        <h2 id="clear" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to clear first</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">What to finish</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Staff</th><td className="border border-gray-300 p-3">Notice, final pay, gratuity, leave, provident fund. See <Link href="/terminating-employees-in-india" className="text-blue-800 font-semibold hover:underline">ending employment</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Contracts</th><td className="border border-gray-300 p-3">Lease, software, insurance, customers</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax</th><td className="border border-gray-300 p-3">All returns filed; open notices answered; withholding tax paid</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST</th><td className="border border-gray-300 p-3">Final return, then cancel the registration</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registrar</th><td className="border border-gray-300 p-3">Every overdue AOC-4 and MGT-7 filed. The strike-off form is not accepted without them</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">RBI</th><td className="border border-gray-300 p-3">Every FC-GPR and FLA return filed; late ones regularised</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Parent</th><td className="border border-gray-300 p-3">Balances between the two companies settled or written off, with tax advice</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank</th><td className="border border-gray-300 p-3">Close the account last, and get the closing letter</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Old filings often delay a closing more than the closing itself.</p>

        <h2 id="strike" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Strike-off step by step</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Stop business and clear the list above.</li>
          <li>Close the bank account.</li>
          <li>Prepare a statement of accounts showing no assets and no liabilities, certified by a Chartered Accountant and no more than 30 days old when filed.</li>
          <li>Pass the board resolution and get consent of shareholders holding 75% of the paid-up capital.</li>
          <li>Every director signs an affidavit and an indemnity bond. Directors abroad sign before a notary and add an apostille or Indian mission stamp.</li>
          <li>File Form STK-2 with the ₹10,000 fee. A central office, C-PACE, handles these forms.</li>
          <li>The Registrar publishes a notice, so that anyone can object.</li>
          <li>The name is removed and the notice of dissolution is published.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">You cannot apply if, in the last three months, the company changed its name, moved to another state, or sold assets outside normal business.</p>

        <h2 id="liquidation" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Voluntary liquidation in short</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A majority of directors declare, on affidavit, that the company can pay its debts in full. Shareholders pass a special resolution and appoint the liquidator within four weeks. If there are debts, creditors holding two-thirds of the value must agree. The liquidator calls for claims, sells assets, pays creditors, sends the surplus to the parent and applies to the tribunal for dissolution. Tax clearances and tribunal dates usually decide the time.</p>

        <h2 id="money" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Getting the last money out</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Route</th><th scope="col" className="border border-gray-300 p-3 text-left">Indian tax</th><th scope="col" className="border border-gray-300 p-3 text-left">Watch for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend before closing</th><td className="border border-gray-300 p-3">Dividend rate, often 10% to 15% under a treaty</td><td className="border border-gray-300 p-3">Only from profits</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Buy-back</th><td className="border border-gray-300 p-3">Capital gains, plus extra tax for a promoter shareholder</td><td className="border border-gray-300 p-3">Legal limit on size</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Capital reduction</th><td className="border border-gray-300 p-3">Part dividend, part capital gain</td><td className="border border-gray-300 p-3">Needs the tribunal; slow</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Surplus on liquidation</th><td className="border border-gray-300 p-3">Dividend up to past profits, the rest as capital gain</td><td className="border border-gray-300 p-3">Liquidator&apos;s certificate</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sale of shares</th><td className="border border-gray-300 p-3">12.5% plus surcharge and cess on gains after 24 months</td><td className="border border-gray-300 p-3">Fair value rules when an Indian resident buys</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The bank sends money abroad only with Forms 145 and 146 and the closing papers. Do not close the account before this is done.</p>

        <h2 id="after" className="text-2xl font-bold text-gray-900 mt-12 mb-4">After closing</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Directors stay liable</strong> for what happened before closing. Strike-off does not cancel claims.</li>
          <li><strong>Restoration.</strong> The tribunal can bring a struck-off company back, in some cases up to 20 years later.</li>
          <li><strong>Records.</strong> Keep accounts, tax files and staff records for at least eight years.</li>
          <li><strong>RBI.</strong> Report the end of the foreign holding through your bank.</li>
          <li><strong>Home country.</strong> Tell your auditor and tax adviser, because the loss or gain appears in the parent&apos;s accounts.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">A bill to change the Companies Act, including parts on removing companies, was before Parliament in December 2026. We check the current rule before filing.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Thinking of Closing Your Indian Company?"} description={"Tell us when it last traded and what is left in it. We will recommend one route, with time and a fixed fee."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "insolvency", "foreign-investment", "fema-reporting"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Thinking of Closing Your Indian Company?"} description={"Tell us when it last traded and what is left in it. We will recommend one route, with time and a fixed fee."} />
    </main>
  )
}
