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

const PAGE_URL = "https://www.theaucorp.com/statutory-audit-indian-subsidiary"

const toc = [
  { id: "who", label: "Who can sign the audit, and who cannot" },
  { id: "calendar", label: "The audit calendar for a March year end" },
  { id: "checks", label: "What the auditor will ask for" },
  { id: "extra", label: "Extra reports that may apply" },
  { id: "group", label: "Working with your group auditor" },
  { id: "change", label: "Changing the auditor and rotation" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is audit mandatory for a private limited company in India?", a: "Yes. Every company needs a statutory audit every year, whatever its turnover, profit or number of employees." },
  { q: "Does a dormant or loss-making subsidiary need an audit?", a: "Yes. No sales or a loss does not remove the duty. The audit is simply shorter." },
  { q: "Can our auditor abroad audit the Indian company?", a: "Not for Indian law. The report must be signed by a Chartered Accountant in practice in India. Your home auditor can review that work for the group accounts." },
  { q: "What is the penalty for not appointing an auditor?", a: "The company and its officers can be fined, and annual filings cannot be completed without an audit report. Late annual filings cost ₹100 a day for each form." },
  { q: "When must the audit be finished?", a: "In time for the annual general meeting, which must be held by 30 September for a March year end. Aim to sign by early September." },
  { q: "Can we choose a December year end?", a: "Only with approval, which a subsidiary of a foreign company can request so that it matches the group. The income tax year stays April to March." },
]

const relatedCards = [
  { title: "Accounting and audit support", desc: "Monthly books, group reporting and audit files.", href: "/accounting-reporting-audit-support" },
  { title: "Internal audit", desc: "When it is compulsory and what to check.", href: "/internal-audit-india" },
  { title: "Annual running cost", desc: "What a subsidiary costs each year.", href: "/annual-cost-of-running-a-subsidiary-in-india" },
  { title: "Secretarial and ROC compliance", desc: "Meetings and annual returns.", href: "/secretarial-roc-compliance" },
  { title: "Compliance calendar", desc: "All dates for the year.", href: "/compliance-calendar" },
  { title: "Change your compliance firm", desc: "How a handover works.", href: "/switch-compliance-provider-india" },
]

export default function StatutoryAuditIndianSubsidiaryPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Statutory Audit of an Indian Subsidiary"}
        description={"Every Indian company needs a yearly audit, whatever its size. Who can sign it, the calendar from March to October and how to be ready for your group auditor."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Statutory Audit" }]} />

      <GuideHero
        eyebrow={"Statutory audit"}
        title={"Statutory Audit of an Indian Subsidiary"}
        updated="22 December 2026"
        answer={<>Every Indian company must have its accounts audited each year by an independent Chartered Accountant. There is no exemption for small companies, new companies or companies with no sales. The board appoints the first auditor within 30 days of incorporation. The year ends on 31 March, and shareholders must receive the audited accounts at a meeting held by 30 September. AU Corporate prepares the accounts and coordinates the audit; an independent auditor signs it.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who can sign the audit, and who cannot</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The auditor must be a Chartered Accountant or CA firm in practice in India, and must be independent of the company.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Person</th><th scope="col" className="border border-gray-300 p-3 text-left">Can they sign?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">An independent Indian CA firm</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Your auditor at home</th><td className="border border-gray-300 p-3">No. An Indian member of the same network can</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The firm that keeps the company&apos;s books</th><td className="border border-gray-300 p-3">No. The Companies Act bars auditors from bookkeeping for the same company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">An employee, director or relative of a director</th><td className="border border-gray-300 p-3">No</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">This is why we keep the two jobs apart. We do the <Link href="/accounting-reporting-audit-support" className="text-blue-800 font-semibold hover:underline">monthly accounting</Link> and prepare the audit file. An independent auditor checks it and signs. The auditor&apos;s fee is quoted separately.</p>

        <h2 id="calendar" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The audit calendar for a March year end</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">When</th><th scope="col" className="border border-gray-300 p-3 text-left">What happens</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Within 30 days of incorporation</th><td className="border border-gray-300 p-3">Board appoints the first auditor</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">First shareholders&apos; meeting</th><td className="border border-gray-300 p-3">Auditor appointed for five years; Form ADT-1 filed within 15 days</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">April to May</th><td className="border border-gray-300 p-3">Books closed, stock counted, balances confirmed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">June to August</th><td className="border border-gray-300 p-3">Audit work, questions and draft accounts</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">By early September</th><td className="border border-gray-300 p-3">Board approves the accounts; auditor signs</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">By 30 September</th><td className="border border-gray-300 p-3">Annual general meeting; tax audit report where there are no related-party dealings abroad</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Within 30 days of the meeting</th><td className="border border-gray-300 p-3">Accounts filed in Form AOC-4</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">By 31 October</th><td className="border border-gray-300 p-3">Tax audit report, transfer pricing Form 48</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Within 60 days of the meeting</th><td className="border border-gray-300 p-3">Annual return in Form MGT-7</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The first annual meeting can be held up to nine months after the end of the first financial year. A company formed between January and March may also be able to end its first year in the following March. Decide this with your accountant early.</p>

        <h2 id="checks" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the auditor will ask for</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Bank statements and confirmations from every bank</li>
          <li>Sales and purchase invoices, and matching GST returns</li>
          <li>Contracts with the parent, and a signed balance from the parent</li>
          <li>Payroll, provident fund and tax deduction records</li>
          <li>Board minutes, share certificates and RBI filings such as <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link></li>
          <li>The fixed asset register and stock count sheets</li>
          <li><strong>Audit trail.</strong> Accounting software must record every change to an entry. This feature has been compulsory since 1 April 2023 and the auditor must report on it.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Foreign parents are often caught by the last point. If the subsidiary uses the group&apos;s system abroad, check that the change log is switched on and that a daily backup sits on a server in India.</p>

        <h2 id="extra" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Extra reports that may apply</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Report</th><th scope="col" className="border border-gray-300 p-3 text-left">When it applies to a private company</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Audit order report (CARO 2020)</th><td className="border border-gray-300 p-3">Unless capital and reserves are up to ₹1 crore, borrowings are up to ₹1 crore and revenue is up to ₹10 crore. Subsidiaries of public companies cannot use this exemption</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Report on internal financial controls</th><td className="border border-gray-300 p-3">Usually when turnover is ₹50 crore or more, or borrowings are ₹25 crore or more</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax audit</th><td className="border border-gray-300 p-3">Turnover above ₹1 crore, or ₹10 crore if cash is 5% or less of receipts and payments</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Transfer pricing report (Form 48)</th><td className="border border-gray-300 p-3">Any cross-border dealing with a group company, from the first rupee</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/internal-audit-india" className="text-blue-800 font-semibold hover:underline">Internal audit</Link></th><td className="border border-gray-300 p-3">Turnover of ₹200 crore, or large bank borrowings</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Whether a private company owned by a <strong>foreign</strong> public company counts as a &quot;subsidiary of a public company&quot; is read differently by different auditors. Ask yours in writing in the first year.</p>

        <h2 id="group" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Working with your group auditor</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Your group usually closes in December and wants numbers in January. India closes in March. Three things keep this simple.</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Agree one set of books with two closing dates.</strong> Indian accounts run to 31 March. The group pack is cut at your own year end.</li>
          <li><strong>Get the group auditor&apos;s instructions early.</strong> They set the materiality, the forms and the deadline for the Indian auditor.</li>
          <li><strong>List the accounting differences once.</strong> Leases, share options and revenue often differ between Indian standards and US GAAP or IFRS.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">US-listed groups should also read <Link href="/usa-to-india/audit-icofr" className="text-blue-800 font-semibold hover:underline">audit and ICOFR for Indian subsidiaries</Link>.</p>

        <h2 id="change" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Changing the auditor and rotation</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>An auditor normally serves five years. Removing one earlier needs central government approval and a special resolution. A resignation is simpler, and the auditor files Form ADT-3.</li>
          <li>Private companies with paid-up capital of ₹50 crore or more, or public borrowings of ₹50 crore or more, must rotate auditors: a firm after ten years.</li>
          <li>A new auditor will ask the old one for a no-objection letter first.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Is the rule changing?</strong> A bill introduced in March 2026 would let some very small companies skip the audit. It was still before a committee of Parliament when we checked, and it is not law.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Get Your Indian Subsidiary Ready for Audit"} description={"Tell us your year end, your group reporting date and who keeps the books today. We will send a list of what is missing and a date plan."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Institute of Chartered Accountants of India", href: "https://www.icai.org/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Get Your Indian Subsidiary Ready for Audit"} description={"Tell us your year end, your group reporting date and who keeps the books today. We will send a list of what is missing and a date plan."} />
    </main>
  )
}
