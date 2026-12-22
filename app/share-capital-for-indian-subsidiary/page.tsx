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

const PAGE_URL = "https://www.theaucorp.com/share-capital-for-indian-subsidiary"

const toc = [
  { id: "how-much", label: "How much to start with" },
  { id: "authorised", label: "Authorised capital and paid-up capital" },
  { id: "send", label: "Sending the money, step by step" },
  { id: "deadlines", label: "The two limits that matter" },
  { id: "later", label: "Adding capital later" },
  { id: "loan", label: "Shares or a loan from the parent?" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is there a minimum capital?", a: "No. The legal minimum for a private limited company was removed in 2015. A few regulated sectors have their own minimum." },
  { q: "Can we send money before incorporation?", a: "The Indian company has no account until it exists. The parent can pay setup costs itself and later receive shares for them, within the RBI limit of 5% of authorised capital or USD 500,000, whichever is lower." },
  { q: "What if shares are not issued in 60 days?", a: "The company must refund the money within the next 15 days. If it does neither, it has broken the foreign exchange rules and must regularise the breach with the RBI." },
  { q: "Can the parent lend instead?", a: "Yes, under the external commercial borrowing rules. Since February 2026 any lender abroad qualifies. The loan usually needs an average life of three years, market interest and an allowed use, and it needs a registration number before the money arrives." },
  { q: "Can another group company send the money?", a: "Avoid it. The bank matches the sender with the shareholder. A payment by a third party needs extra papers and often delays the RBI filing." },
  { q: "Is share capital taxed in India?", a: "Money received for shares is capital, not income. Later profit made with it is taxed in the usual way." },
]

const relatedCards = [
  { title: "FC-GPR filing", desc: "Deadline, papers and late fee.", href: "/fc-gpr-filing" },
  { title: "Bank account", desc: "Open it before you send money.", href: "/bank-account-for-indian-subsidiary" },
  { title: "Share valuation", desc: "Needed for every later issue.", href: "/share-valuation-india-registered-valuer-fema" },
  { title: "FEMA service", desc: "We handle issue and reporting.", href: "/fema-rbi-compliance" },
  { title: "Loan from the parent company", desc: "The 2026 RBI rules and the tax.", href: "/parent-company-loan-ecb-india" },
  { title: "Demat of shares", desc: "Electronic shares and your deadline.", href: "/demat-shares-indian-subsidiary" },
]

export default function ShareCapitalForIndianSubsidiaryPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Share Capital for an Indian Subsidiary: How Much, and How to Send It"}
        description={"There is no legal minimum capital for an Indian private company. How much to start with, how to send it, the 60 and 30 day limits, and loans or shares."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Share Capital" }]} />

      <GuideHero
        eyebrow={"Share capital"}
        title={"Share Capital for an Indian Subsidiary: How Much, and How to Send It"}
        updated="22 December 2026"
        answer={<>There is no legal minimum share capital for an Indian private limited company. Most foreign parents start with about ₹10 lakh, or enough for three to six months of costs. The parent sends the money from its own account to the Indian company&apos;s account. Shares must be issued within 60 days of receipt and reported to the RBI within 30 days of issue.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="how-much" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How much to start with</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Work it out from the first months of spending, not from a rule of thumb.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Monthly spending</th><th scope="col" className="border border-gray-300 p-3 text-left">Months to cover</th><th scope="col" className="border border-gray-300 p-3 text-left">Starting capital</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">₹2 lakh: no staff, basic compliance</th><td className="border border-gray-300 p-3">5</td><td className="border border-gray-300 p-3">₹10 lakh</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">₹10 lakh: 5 engineers and a small office</th><td className="border border-gray-300 p-3">4</td><td className="border border-gray-300 p-3">₹40 lakh</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">₹30 lakh: 15 staff, deposits and laptops</th><td className="border border-gray-300 p-3">4</td><td className="border border-gray-300 p-3">₹1.2 crore</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">These are examples. Check three things before you fix the number:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>When will the Indian company earn?</strong> If it bills the parent every month at cost plus a margin, it needs less capital.</li>
          <li><strong>Is there a sector minimum?</strong> A few regulated businesses, such as some financial services, have their own.</li>
          <li><strong>What will the bank and landlord think?</strong> A company with ₹1 lakh of capital may be asked for larger deposits.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Our setup fee covers government fees and stamp duty for share capital up to ₹10 lakh. Above that, the extra stamp duty depends on the state.</p>

        <h2 id="authorised" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Authorised capital and paid-up capital</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Authorised capital</th><th scope="col" className="border border-gray-300 p-3 text-left">Paid-up capital</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Meaning</th><td className="border border-gray-300 p-3">The most shares the company may issue</td><td className="border border-gray-300 p-3">Shares issued and paid for</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Set in</th><td className="border border-gray-300 p-3">The memorandum</td><td className="border border-gray-300 p-3">Each share issue</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Cost</th><td className="border border-gray-300 p-3">Government fee and stamp duty</td><td className="border border-gray-300 p-3">Stamp duty on share certificates</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">To raise it</th><td className="border border-gray-300 p-3">Shareholders&apos; resolution and a filing</td><td className="border border-gray-300 p-3">Board resolution, shares, filings</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Set the authorised capital with room for the next 12 months. Raising it later is simple, but takes a resolution and a fee each time.</p>

        <h2 id="send" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sending the money, step by step</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Open the account.</strong> The company needs its <Link href="/bank-account-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">Indian bank account</Link> first.</li>
          <li><strong>Send from the shareholder&apos;s own account.</strong> The sender&apos;s name must match the shareholder in the memorandum.</li>
          <li><strong>State the purpose.</strong> Write &quot;equity share capital&quot; and use purpose code P0006.</li>
          <li><strong>Send a little extra.</strong> Banks take charges on the way. If ₹10,00,000 is due, a receipt of ₹9,98,500 leaves the shares short-paid.</li>
          <li><strong>Collect two papers.</strong> The inward remittance certificate and the KYC report on the sender.</li>
          <li><strong>Issue the shares</strong> and record them in the register of members.</li>
          <li><strong>File</strong> <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">Form FC-GPR</Link> with the RBI, and PAS-3 with the Registrar for shares issued after incorporation.</li>
          <li><strong>File INC-20A</strong> within 180 days of incorporation. The company cannot start business or borrow before it is filed.</li>
        </ol>

        <h2 id="deadlines" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The two limits that matter</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Limit</th><th scope="col" className="border border-gray-300 p-3 text-left">What must happen</th><th scope="col" className="border border-gray-300 p-3 text-left">If missed</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">60 days from receiving the money</th><td className="border border-gray-300 p-3">Issue the shares</td><td className="border border-gray-300 p-3">Refund the money within the next 15 days</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">30 days from issuing the shares</th><td className="border border-gray-300 p-3">File FC-GPR</td><td className="border border-gray-300 p-3">A late fee, starting at ₹7,500</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Money kept without shares and without a refund breaks the foreign exchange rules, and it can also be treated as a deposit under company law. Put both dates in the calendar on the day the money arrives.</p>

        <h2 id="later" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Adding capital later</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The first shares, taken by signing the memorandum, are issued at face value. Every later issue to a foreign shareholder must be at or above fair value, certified by a Chartered Accountant or a SEBI-registered merchant banker. See <Link href="/share-valuation-india-registered-valuer-fema" className="text-blue-800 font-semibold hover:underline">share valuation</Link>.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Common ways to add money:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Rights issue</strong> to the existing shareholders. The usual route for a wholly owned company.</li>
          <li><strong>Private placement</strong> to a new investor. More paperwork and a separate bank account for the money.</li>
          <li><strong>Shares for costs the parent already paid</strong> before incorporation. Allowed for 100% automatic-route sectors, up to 5% of authorised capital or USD 500,000, whichever is lower. The shares must be reported within one year of incorporation, with the auditor&apos;s certificate.</li>
        </ul>

        <h2 id="loan" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Shares or a loan from the parent?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Equity shares</th><th scope="col" className="border border-gray-300 p-3 text-left">Loan from the parent</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Return to the parent</th><td className="border border-gray-300 p-3">Dividend, only from profit</td><td className="border border-gray-300 p-3">Interest, whether or not there is profit</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Getting the money back</th><td className="border border-gray-300 p-3">Buy-back, capital reduction or sale</td><td className="border border-gray-300 p-3">Repayment on schedule</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Rules</th><td className="border border-gray-300 p-3">Pricing and FC-GPR</td><td className="border border-gray-300 p-3">External commercial borrowing rules: allowed use, three-year minimum term, market interest</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Before the money comes</th><td className="border border-gray-300 p-3">Nothing to register</td><td className="border border-gray-300 p-3">A loan registration number from the RBI</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Afterwards</th><td className="border border-gray-300 p-3">Yearly FLA return</td><td className="border border-gray-300 p-3">Form ECB 2 for each month with a transaction</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax in India</th><td className="border border-gray-300 p-3">Dividend is not deductible</td><td className="border border-gray-300 p-3">Interest may be deductible, within limits</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Most parents start with shares and add a loan once the business is steady. The RBI rewrote its borrowing rules in 2026, so check the current direction before you sign a loan. More options are in <Link href="/funding-instruments-india-ccd-ccps-convertible-notes" className="text-blue-800 font-semibold hover:underline">CCDs, CCPS and convertible notes</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Not Sure How Much to Send?"} description={"Tell us your first six months of plans. We will suggest the amount, the split and the dates."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "fema-reporting", "ecb", "companies"]} />
        <GuideSources sources={[
          { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Not Sure How Much to Send?"} description={"Tell us your first six months of plans. We will suggest the amount, the split and the dates."} />
    </main>
  )
}
