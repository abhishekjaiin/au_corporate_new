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

const PAGE_URL = "https://www.theaucorp.com/switch-compliance-provider-india"

const toc = [
  { id: "signs", label: "Signs that it is time" },
  { id: "first", label: "What to check in the first two weeks" },
  { id: "handover", label: "The handover list" },
  { id: "timeline", label: "A 30-day plan" },
  { id: "missed", label: "Fixing filings that were missed" },
  { id: "auditor", label: "Changing the statutory auditor" },
  { id: "letter", label: "A short notice you can send" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can we switch mid-year?", a: "Yes. The new firm takes opening balances from the last closed month. Changing right after a filing week works best." },
  { q: "Who tells the old firm?", a: "You do, in writing, because the contract is with you. The new firm can prepare the letter and the handover list." },
  { q: "What if records are missing?", a: "Much can be rebuilt from bank statements, portals and public Registrar records. It takes longer, so agree on a separate fixed fee for the clean-up." },
  { q: "Can the old firm keep our documents?", a: "Your statutory records belong to the company. A firm may argue about its own working papers when fees are unpaid, so settle disputed invoices early." },
  { q: "Do we have to tell any authority?", a: "Not about the accounting firm. Update contact details on each portal. A change of auditor is filed with the Registrar." },
  { q: "Can one firm take over everything?", a: "Accounting, tax, payroll, Registrar and RBI work, yes. The statutory auditor must be independent." },
]

const relatedCards = [
  { title: "Annual running cost", desc: "Compare your current fees line by line.", href: "/annual-cost-of-running-a-subsidiary-in-india" },
  { title: "Compliance calendar", desc: "Every date in the year.", href: "/compliance-calendar" },
  { title: "Accounting service", desc: "From USD 240 a month.", href: "/accounting-reporting-audit-support" },
  { title: "FEMA service", desc: "Late RBI filings and compounding.", href: "/fema-rbi-compliance" },
  { title: "Internal audit", desc: "Check the old records with fresh eyes.", href: "/internal-audit-india" },
]

export default function SwitchComplianceProviderIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Changing Your Accountant or Compliance Firm in India: How to Switch Without a Gap"}
        description={"How a foreign parent moves its Indian subsidiary to a new accounting and compliance firm: handover list, first checks, missed filings and the auditor."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Change Provider" }]} />

      <GuideHero
        eyebrow={"Changing provider"}
        title={"Changing Your Accountant or Compliance Firm in India: How to Switch Without a Gap"}
        updated="22 December 2026"
        answer={<>You can change your Indian accounting or compliance firm at any time in the year. Ask the new firm to check the filing record first, then give notice, collect a handover file and pass on portal access on one agreed date. The statutory auditor is different: an auditor is appointed for five years and leaves by resignation or a formal removal process.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="signs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Signs that it is time</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>You learn about a due date after it has passed.</li>
          <li>Nobody can send you the receipt for the last RBI yearly return.</li>
          <li>Questions take a week, or go to a different person each time.</li>
          <li>You get invoices for &quot;extra work&quot; that you did not approve.</li>
          <li>The firm holds the only login or digital signature for your company.</li>
          <li>Reports to head office arrive in a format your finance team has to rebuild.</li>
        </ul>

        <h2 id="first" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to check in the first two weeks</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">What we look at</th><th scope="col" className="border border-gray-300 p-3 text-left">Why</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registrar</th><td className="border border-gray-300 p-3">Filing history for every year since incorporation</td><td className="border border-gray-300 p-3">Missed forms carry daily fees</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">RBI</th><td className="border border-gray-300 p-3">FC-GPR for every share issue; FLA for every year</td><td className="border border-gray-300 p-3">Late filing carries a fee, and can block the next funding round</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Income tax</th><td className="border border-gray-300 p-3">Returns, open notices, withholding tax defaults</td><td className="border border-gray-300 p-3">Notices have short reply dates</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Transfer pricing</th><td className="border border-gray-300 p-3">Reports for every year with group dealings</td><td className="border border-gray-300 p-3">High penalties</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST</th><td className="border border-gray-300 p-3">Returns against books; credits</td><td className="border border-gray-300 p-3">Mismatches lead to notices</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Payroll</th><td className="border border-gray-300 p-3">Provident fund, insurance and salary tax</td><td className="border border-gray-300 p-3">Staff notice errors first</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Books</th><td className="border border-gray-300 p-3">Last closed month, bank reconciliation, parent balance</td><td className="border border-gray-300 p-3">Shows the real state of the accounts</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company records</th><td className="border border-gray-300 p-3">Minutes, registers, share certificates</td><td className="border border-gray-300 p-3">Needed for any sale or funding</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">You get a list with three colours: missing and urgent, missing and fixable, in order. Decide on the switch after you see it.</p>

        <h2 id="handover" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The handover list</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><strong>From the old firm</strong></p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Accounting data file, not only PDF reports</li>
          <li>Ledgers, trial balance and fixed asset list</li>
          <li>All returns and receipts: income tax, GST, withholding tax, provident fund</li>
          <li>Transfer pricing reports and the agreements behind them</li>
          <li>Minutes, registers, share certificates and all Registrar forms</li>
          <li>FC-GPR approvals, remittance certificates, FLA receipts</li>
          <li>Notices and replies</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Access to move</strong></p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Income tax, GST, withholding tax, provident fund and Registrar portals</li>
          <li>RBI FIRMS and FLAIR logins</li>
          <li>Directors&apos; digital signature tokens</li>
          <li>Email address and phone number registered on every portal</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Change the registered email and phone first. Codes and notices go there, and an old firm&apos;s address can hide a notice for months.</p>

        <h2 id="timeline" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A 30-day plan</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Days</th><th scope="col" className="border border-gray-300 p-3 text-left">Step</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1 to 10</th><td className="border border-gray-300 p-3">New firm checks public records and what you have</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">10</th><td className="border border-gray-300 p-3">You approve scope and fee, then give notice to the old firm</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">11 to 20</th><td className="border border-gray-300 p-3">Handover file and access; questions answered</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">21 to 25</th><td className="border border-gray-300 p-3">New firm loads the books and matches opening balances</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">26 to 30</th><td className="border border-gray-300 p-3">First month closed by the new firm; old access removed</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Pick a date just after a filing week. Withholding tax is paid by the 7th, GST returns fall on the 11th and 20th, and provident fund on the 15th. So the 21st is a good day to move.</p>

        <h2 id="missed" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Fixing filings that were missed</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Missed</th><th scope="col" className="border border-gray-300 p-3 text-left">Usual fix</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">FC-GPR, up to three years late</th><td className="border border-gray-300 p-3">File with the <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">late submission fee</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">FC-GPR, more than three years late</th><td className="border border-gray-300 p-3">Compounding with the RBI</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">FLA return</th><td className="border border-gray-300 p-3">File late, with a flat fee of ₹7,500 for each return</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">AOC-4 or MGT-7</th><td className="border border-gray-300 p-3">File with the daily additional fee</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Withholding tax</th><td className="border border-gray-300 p-3">Pay with interest, then file or correct the return</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Income tax return</th><td className="border border-gray-300 p-3">Updated return where allowed, with extra tax</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Transfer pricing report</th><td className="border border-gray-300 p-3">File as soon as possible and prepare reasons for the delay</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Start with what blocks other things: RBI filings hold up new funding, and Registrar filings can affect the directors. In one case we settled <Link href="/case-studies/china-subsidiary-fema-compounding" className="text-blue-800 font-semibold hover:underline">14 foreign exchange contraventions</Link> for a client.</p>

        <h2 id="auditor" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Changing the statutory auditor</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The auditor reports to the shareholders and cannot be replaced like a supplier.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>At the end of the term.</strong> An auditor is appointed for five years. Appoint a new one at that annual meeting.</li>
          <li><strong>By resignation.</strong> The auditor files Form ADT-3 within 30 days. The board fills the gap within 30 days, and shareholders approve within three months.</li>
          <li><strong>By removal during the term.</strong> This needs government approval, a special resolution and a hearing. It takes months.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Most changes happen by agreed resignation after the yearly audit is signed. The new auditor writes to the old one before accepting.</p>

        <p className="text-gray-600 leading-relaxed mb-4">The firm that keeps your books cannot also be your auditor.</p>

        <h2 id="letter" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A short notice you can send</h2>
        <p className="text-gray-600 leading-relaxed mb-4">&quot;We are moving our accounting and compliance work to a new firm from [date]. Please complete all filings due before that date, send the handover list attached by [date] and confirm any fees outstanding. Please pass portal access and digital signature tokens to [name].&quot;</p>

        <p className="text-gray-600 leading-relaxed mb-4">Check your contract for the notice period and settle open invoices. A paid bill is the fastest way to a full handover.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Want a Second Look at Your Indian Company?"} description={"Send us the company name and year of incorporation. We will tell you what the public record shows is missing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "late-fee", "fema-reporting"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Want a Second Look at Your Indian Company?"} description={"Send us the company name and year of incorporation. We will tell you what the public record shows is missing."} />
    </main>
  )
}
