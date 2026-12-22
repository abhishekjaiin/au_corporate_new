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

const PAGE_URL = "https://www.theaucorp.com/parent-company-loan-ecb-india"

const toc = [
  { id: "new", label: "What changed in February 2026" },
  { id: "compare", label: "Loan or share capital?" },
  { id: "not", label: "What the money cannot be used for" },
  { id: "steps", label: "Steps from agreement to repayment" },
  { id: "tax", label: "Tax on the interest: an example" },
  { id: "trouble", label: "If the subsidiary cannot repay" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a foreign parent give a loan to its Indian subsidiary?", a: "Yes, as an external commercial borrowing. The loan needs a registration number from the RBI before any money is sent." },
  { q: "What is the minimum period of an ECB?", a: "An average of three years. Manufacturing companies can borrow for one to three years, up to USD 150 million outstanding." },
  { q: "Can the loan be used for salaries and rent?", a: "Yes. General business costs are allowed under the 2026 rules. Property trading, most farming and share trading are not." },
  { q: "Is an interest-free loan allowed?", a: "The RBI rules set no minimum interest. The tax side still expects dealings with the parent to be reviewed for arm's length pricing, so record the reason." },
  { q: "What is an LRN?", a: "The loan registration number. The RBI issues it after your bank forwards Form ECB 1. A bank cannot accept the loan money without it." },
  { q: "Is Form ECB 2 still filed every month?", a: "No. Since the 2026 rules it is filed only when something happened in the month, within seven calendar days of the month end." },
]

const relatedCards = [
  { title: "Convertible debentures and preference shares", desc: "Between a loan and shares.", href: "/funding-instruments-india-ccd-ccps-convertible-notes" },
  { title: "Share capital", desc: "How much to start with.", href: "/share-capital-for-indian-subsidiary" },
  { title: "Withholding tax rates", desc: "Treaty rates on interest.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "FEMA and RBI compliance", desc: "LRN and ECB filings done for you.", href: "/fema-rbi-compliance" },
  { title: "Compounding and late filings", desc: "If money came in without an LRN.", href: "/fema-compounding-late-filing" },
  { title: "FLA return", desc: "Loans are reported here too.", href: "/fla-return-filing" },
]

export default function ParentCompanyLoanEcbIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Loan from a Foreign Parent to an Indian Subsidiary (ECB)"}
        description={"New RBI rules from February 2026 for loans from a foreign parent: three-year minimum, how much you can borrow, banned uses, LRN, Form ECB 2 and interest tax."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Parent Company Loan (ECB)" }]} />

      <GuideHero
        eyebrow={"Loans from abroad"}
        title={"Loan from a Foreign Parent to an Indian Subsidiary (ECB)"}
        updated="22 December 2026"
        answer={<>A foreign parent can lend to its Indian subsidiary under the external commercial borrowing (ECB) rules, which the RBI rewrote in February 2026. The loan needs an average life of at least three years, or one to three years for manufacturers up to USD 150 million. Interest must be at market level. You need a loan registration number (LRN) before the first rupee arrives, and each drawdown, interest payment and repayment is reported within seven days of the month end.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="new" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What changed in February 2026</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many guides online still describe the old rules. These are the main differences.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Before</th><th scope="col" className="border border-gray-300 p-3 text-left">Now</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who can borrow</th><td className="border border-gray-300 p-3">Listed types of companies</td><td className="border border-gray-300 p-3">Any Indian entity formed under a law, including an LLP</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who can lend</th><td className="border border-gray-300 p-3">Lenders meeting several tests</td><td className="border border-gray-300 p-3">Any person outside India</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Limit</th><td className="border border-gray-300 p-3">USD 750 million a year</td><td className="border border-gray-300 p-3">USD 1 billion outstanding, or total borrowing of three times net worth, whichever is higher</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest cost</th><td className="border border-gray-300 p-3">A fixed ceiling over a benchmark</td><td className="border border-gray-300 p-3">In line with the market; no fixed ceiling for loans of three years or more</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Reporting</th><td className="border border-gray-300 p-3">Form ECB 2 every month</td><td className="border border-gray-300 p-3">Only for a month in which something happened</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Loans that already had an LRN stay under their old terms, except that the new reporting applies to them.</p>

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Loan or share capital?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Question</th><th scope="col" className="border border-gray-300 p-3 text-left">Loan</th><th scope="col" className="border border-gray-300 p-3 text-left">Shares</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Can the parent get the money back?</th><td className="border border-gray-300 p-3">Yes, on the agreed dates</td><td className="border border-gray-300 p-3">Only by dividend, buy-back, sale or closing</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax in India</th><td className="border border-gray-300 p-3">Interest reduces taxable profit, within limits</td><td className="border border-gray-300 p-3">Dividends do not</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Withholding tax</th><td className="border border-gray-300 p-3">On interest, often 10% to 15% by treaty</td><td className="border border-gray-300 p-3">On dividends, often 5% to 15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Allowed for daily expenses and salaries</th><td className="border border-gray-300 p-3">Yes, since the new rules, if the use is not banned</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">First year of a new company</th><td className="border border-gray-300 p-3">Hard: the bank wants to see capital first</td><td className="border border-gray-300 p-3">Normal route</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Paperwork</th><td className="border border-gray-300 p-3">LRN, then event reports</td><td className="border border-gray-300 p-3">One FC-GPR for each issue</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Most groups start with <Link href="/share-capital-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">share capital</Link> for the first 12 to 18 months of costs and add a loan later. For a mix of the two, see <Link href="/funding-instruments-india-ccd-ccps-convertible-notes" className="text-blue-800 font-semibold hover:underline">convertible debentures and preference shares</Link>.</p>

        <h2 id="not" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the money cannot be used for</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Buying land or trading in property, and building farmhouses</li>
          <li>Chit funds and nidhi companies</li>
          <li>Most farming and plantation activity</li>
          <li>Trading in shares and securities. Taking control of a company for strategic reasons is allowed</li>
          <li>Repaying a rupee loan that was used for any of these, or one that has gone bad</li>
          <li>Lending the money on for any of these uses</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Office rent, salaries, equipment and stock are not on the list.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Steps from agreement to repayment</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Board approval</strong> in the subsidiary, and a check of its borrowing powers.</li>
          <li><strong>Loan agreement</strong> with amount, currency, interest, dates and security. It can be in rupees or foreign currency.</li>
          <li><strong>Price check.</strong> The parent is a related party, so the interest must be at arm&apos;s length. Keep a short study.</li>
          <li><strong>Form ECB 1</strong> through your bank, to get the LRN from the RBI. No money before this.</li>
          <li><strong>Drawdown.</strong> Money meant for rupee costs must reach an Indian account by the end of the next month. Until used, it can sit in a fixed deposit for up to a year.</li>
          <li><strong>Form ECB 2</strong> within seven days of the end of any month with a drawdown, payment or change.</li>
          <li><strong>Interest payments</strong>, with tax deducted and Form 145 filed before each one.</li>
        </ol>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax on the interest: an example</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A German parent lends ₹10 crore at 9%.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Amount</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Yearly interest</th><td className="border border-gray-300 p-3">₹90 lakh</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian tax deducted at the 10% treaty rate</th><td className="border border-gray-300 p-3">₹9 lakh</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sent to Germany</th><td className="border border-gray-300 p-3">₹81 lakh</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Profit tax saved in India at 25.17%</th><td className="border border-gray-300 p-3">About ₹22.65 lakh</td></tr>
            </tbody>
          </table>
        </div>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Once interest to group lenders passes ₹1 crore a year, the deduction is capped at 30% of operating profit (EBITDA). The rest carries forward for up to eight years.</li>
          <li>Treaty rates for lenders in 30 countries are on our <Link href="/india-withholding-tax-dtaa-rates" className="text-blue-800 font-semibold hover:underline">withholding tax page</Link>.</li>
        </ul>

        <h2 id="trouble" className="text-2xl font-bold text-gray-900 mt-12 mb-4">If the subsidiary cannot repay</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Extend the loan.</strong> Agree it before the due date and report the change.</li>
          <li><strong>Turn it into shares.</strong> Allowed if the lender agrees, the sector permits foreign ownership and the shares are priced at fair value or more. File FC-GPR as well.</li>
          <li><strong>Repay early</strong> out of new share capital. The new rules allow this.</li>
          <li><strong>Waive it.</strong> Possible, but the write-off can be taxed in India. Get advice first.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Never let the due date pass in silence. A missed report is a <Link href="/fema-compounding-late-filing" className="text-blue-800 font-semibold hover:underline">FEMA breach</Link>, even within one group.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Planning to Lend to Your Indian Company?"} description={"Tell us the amount, currency and purpose. We will check it against the 2026 rules and compare the tax cost with share capital."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["fema-reporting", "fema"]} />
        <GuideSources sources={[
          { label: "RBI: Borrowing and Lending Regulations, first amendment, February 2026", href: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13305" },
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Planning to Lend to Your Indian Company?"} description={"Tell us the amount, currency and purpose. We will check it against the 2026 rules and compare the tax cost with share capital."} />
    </main>
  )
}
