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

const PAGE_URL = "https://www.theaucorp.com/accounting-outsourcing-india"

const toc = [
  { id: "choose", label: "Hire, outsource or do both?" },
  { id: "control", label: "You stay in control of the money" },
  { id: "month", label: "A month in the life of your accounts" },
  { id: "rules", label: "Indian rules your group system must meet" },
  { id: "start", label: "Moving to us in three days" },
  { id: "price", label: "What it costs, and what is not included" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How much does outsourced accounting cost in India?", a: "Our monthly accounting for an Indian subsidiary starts at USD 240. The final fee depends on transactions, bank accounts, states and staff." },
  { q: "Can the accounts be kept in our own group software?", a: "Yes, if it records every change, keeps a daily backup in India and can produce accounts in rupees. Otherwise we keep the Indian books and send you a file to upload." },
  { q: "Is it safe to give an outside firm bank access?", a: "Give view-only access. We prepare payments and your approvers release them. No outside accountant needs power to move money." },
  { q: "Do you report in US GAAP or IFRS?", a: "Yes. We keep the Indian books and prepare the monthly pack in the format your parent uses." },
  { q: "Can the accounting firm also sign the audit?", a: "No. Indian law bars an auditor from keeping the books of the same company, so the two must be separate." },
]

const relatedCards = [
  { title: "Accounting, reporting and audit support", desc: "The full service, step by step.", href: "/accounting-reporting-audit-support" },
  { title: "Statutory audit", desc: "Who signs it and when.", href: "/statutory-audit-indian-subsidiary" },
  { title: "Payroll and expat services", desc: "Salaries, provident fund and staff tax.", href: "/payroll-expat-services" },
  { title: "Annual running cost", desc: "A full year in figures.", href: "/annual-cost-of-running-a-subsidiary-in-india" },
  { title: "Taxes a subsidiary pays", desc: "Rates and dates in plain words.", href: "/taxes-for-indian-subsidiary" },
  { title: "Change your compliance firm", desc: "A clean handover.", href: "/switch-compliance-provider-india" },
]

export default function AccountingOutsourcingIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Outsourced Accounting for Foreign Companies in India"}
        description={"Should your Indian subsidiary hire an accountant or outsource? Compare cost, control and cover, see a month-end timetable and learn who approves payments."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Outsourced Accounting" }]} />

      <GuideHero
        eyebrow={"Outsourced accounting"}
        title={"Outsourced Accounting for Foreign Companies in India"}
        updated="22 December 2026"
        answer={<>A foreign company can outsource all the accounting of its Indian subsidiary: bookkeeping, tax payments, payroll and the monthly report to head office. It suits most subsidiaries until they have enough transactions to keep a finance team busy. AU Corporate&apos;s monthly accounting starts at USD 240 and takes three days to start. You keep control of the bank account: we prepare payments, and your own people approve them.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="choose" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Hire, outsource or do both?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Question</th><th scope="col" className="border border-gray-300 p-3 text-left">Own accountant</th><th scope="col" className="border border-gray-300 p-3 text-left">Outsourced team</th><th scope="col" className="border border-gray-300 p-3 text-left">Mix</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Best when</th><td className="border border-gray-300 p-3">Many invoices every day, stock or a factory</td><td className="border border-gray-300 p-3">A service company, a new subsidiary, a small team</td><td className="border border-gray-300 p-3">One person on site, specialists behind them</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Cover for leave or resignation</th><td className="border border-gray-300 p-3">None unless you hire two</td><td className="border border-gray-300 p-3">Built in</td><td className="border border-gray-300 p-3">Partly</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Knowledge of GST, tax deduction and RBI rules</th><td className="border border-gray-300 p-3">Depends on one person</td><td className="border border-gray-300 p-3">Several specialists</td><td className="border border-gray-300 p-3">Good</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Speed of a quick answer on site</th><td className="border border-gray-300 p-3">Best</td><td className="border border-gray-300 p-3">By email or call</td><td className="border border-gray-300 p-3">Best</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Main risk</th><td className="border border-gray-300 p-3">One person knows everything</td><td className="border border-gray-300 p-3">Papers sent late by your side</td><td className="border border-gray-300 p-3">Unclear split of work</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A simple rule: outsource until someone would be busy with accounts for the whole week. Then hire a finance executive and keep the reviews, tax and RBI work outside.</p>

        <h2 id="control" className="text-2xl font-bold text-gray-900 mt-12 mb-4">You stay in control of the money</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Head offices often worry about fraud more than about bookkeeping. Set the rights like this from day one.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Task</th><th scope="col" className="border border-gray-300 p-3 text-left">Us</th><th scope="col" className="border border-gray-300 p-3 text-left">Your team</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Enter bills and invoices</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Sends the papers</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Prepare the payment file</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">—</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Approve and release payments</th><td className="border border-gray-300 p-3">Never</td><td className="border border-gray-300 p-3">Two people, one of them at head office</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Change a vendor&apos;s bank details</th><td className="border border-gray-300 p-3">Prepares</td><td className="border border-gray-300 p-3">Confirms by phone, then approves</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">View bank statements</th><td className="border border-gray-300 p-3">View only</td><td className="border border-gray-300 p-3">Full</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sign tax returns</th><td className="border border-gray-300 p-3">Prepares</td><td className="border border-gray-300 p-3">Director signs</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If a provider asks for sole power to release payments, say no.</p>

        <h2 id="month" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A month in the life of your accounts</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Day of the next month</th><th scope="col" className="border border-gray-300 p-3 text-left">What is done</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1 to 3</th><td className="border border-gray-300 p-3">You send bank statements, bills, expense claims and payroll changes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">By 7</th><td className="border border-gray-300 p-3">Tax deducted from salaries and suppliers is paid</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">By 11</th><td className="border border-gray-300 p-3">GST sales return filed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">5 to 10</th><td className="border border-gray-300 p-3">Bank, supplier and group balances matched</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">8 to 12</th><td className="border border-gray-300 p-3">Management report sent to head office</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">By 15</th><td className="border border-gray-300 p-3">Provident fund paid</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">By 20</th><td className="border border-gray-300 p-3">GST summary return filed and tax paid</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Your group may need numbers earlier. We can send a flash report by day 3, with estimates for missing bills.</p>

        <h2 id="rules" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Indian rules your group system must meet</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Books at the registered office.</strong> They can be electronic, but must be open to inspection in India. Keeping them elsewhere in India needs a notice in Form AOC-5.</li>
          <li><strong>Daily backup in India.</strong> If the system runs abroad, a copy must be saved every day on a server in India.</li>
          <li><strong>Change log always on.</strong> Software must record who changed an entry and when. It cannot be switched off.</li>
          <li><strong>Rupees and Indian standards.</strong> The legal accounts are in rupees. The group report in your currency is a second view of the same books.</li>
          <li><strong>Eight years of records.</strong> Keep vouchers and books for at least eight financial years.</li>
        </ul>

        <h2 id="start" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Moving to us in three days</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Day 1: access.</strong> View-only bank access, last trial balance, GST and tax logins.</li>
          <li><strong>Day 2: mapping.</strong> We match your group&apos;s account codes to the Indian ones.</li>
          <li><strong>Day 3: calendar.</strong> You get a list of dates, contacts and who sends what.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Taking over old books takes longer if they were not reconciled. We tell you what is missing before we quote for the clean-up. If you are leaving another firm, read <Link href="/switch-compliance-provider-india" className="text-blue-800 font-semibold hover:underline">how to change your compliance firm</Link>.</p>

        <h2 id="price" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What it costs, and what is not included</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Monthly accounting starts at <strong>USD 240 a month</strong>. The price rises with the number of transactions, bank accounts, states and employees. You get a fixed quote in writing.</p>

        <p className="text-gray-600 leading-relaxed mb-4">It does not include the <Link href="/statutory-audit-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">statutory auditor&apos;s fee</Link>, the yearly transfer pricing study or work to rebuild old records. The full service list is on our <Link href="/accounting-reporting-audit-support" className="text-blue-800 font-semibold hover:underline">accounting and reporting page</Link>, and the <Link href="/annual-cost-of-running-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">annual cost guide</Link> adds up a whole year.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Get a Fixed Monthly Price for Your Accounts"} description={"Tell us how many invoices, employees and bank accounts you have. We will reply with a fixed fee and a start date."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "cgst"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "GST portal", href: "https://www.gst.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Get a Fixed Monthly Price for Your Accounts"} description={"Tell us how many invoices, employees and bank accounts you have. We will reply with a fixed fee and a start date."} />
    </main>
  )
}
