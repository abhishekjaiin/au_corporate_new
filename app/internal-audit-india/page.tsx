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

const PAGE_URL = "https://www.theaucorp.com/internal-audit-india"

const toc = [
  { id: "limits", label: "When is it compulsory?" },
  { id: "diff", label: "Internal and statutory audit compared" },
  { id: "risks", label: "Where problems hide in a foreign-owned subsidiary" },
  { id: "plan", label: "A first-year plan that fits a small subsidiary" },
  { id: "report", label: "What a useful report looks like" },
  { id: "group", label: "Linking it to your group rules" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is internal audit mandatory for private limited companies?", a: "Only if turnover was ₹200 crore or more, or bank and institutional borrowings reached ₹100 crore, in the previous financial year." },
  { q: "Can the statutory auditor also be the internal auditor?", a: "No. The Companies Act bars the statutory auditor from doing the internal audit of the same company." },
  { q: "Who appoints the internal auditor?", a: "The board of directors, by a resolution at a meeting. A company with an audit committee agrees the scope with it." },
  { q: "Can our group internal audit team do it from abroad?", a: "Yes, as a voluntary check. Where it is compulsory, the board must formally appoint the person or firm. Local help is useful for tax, payroll and documents." },
  { q: "What is the penalty for not having an internal audit?", a: "There is no fee written into that section, so the general penalty of the Companies Act applies. The statutory auditor also comments on it in the report." },
]

const relatedCards = [
  { title: "Statutory audit", desc: "The yearly audit every company needs.", href: "/statutory-audit-indian-subsidiary" },
  { title: "Outsourced accounting", desc: "How to split duties and approvals.", href: "/accounting-outsourcing-india" },
  { title: "Audit and ICOFR for US groups", desc: "Sarbanes-Oxley work in India.", href: "/usa-to-india/audit-icofr" },
  { title: "Change your compliance firm", desc: "If the review shows real problems.", href: "/switch-compliance-provider-india" },
  { title: "Payroll and expat services", desc: "Clean payroll, month by month.", href: "/payroll-expat-services" },
  { title: "Compliance calendar", desc: "Check that nothing was late.", href: "/compliance-calendar" },
]

export default function InternalAuditIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Internal Audit for Indian Subsidiaries of Foreign Companies"}
        description={"When internal audit is compulsory for a private company in India, how it differs from the statutory audit, and a first-year plan for a foreign-owned one."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Internal Audit" }]} />

      <GuideHero
        eyebrow={"Internal audit"}
        title={"Internal Audit for Indian Subsidiaries of Foreign Companies"}
        updated="22 December 2026"
        answer={<>Internal audit is compulsory for a private company in India if, in the previous year, its turnover was ₹200 crore or more, or its borrowings from banks and public financial institutions reached ₹100 crore. Below that it is a choice. Many foreign parents still ask for a yearly check, because the owners are far away and a few local people control cash, suppliers and payroll. The board appoints the internal auditor, who cannot be the statutory auditor.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="limits" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When is it compulsory?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Company</th><th scope="col" className="border border-gray-300 p-3 text-left">Compulsory if, in the previous year</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Private company</th><td className="border border-gray-300 p-3">Turnover of ₹200 crore or more, <strong>or</strong> bank and institutional loans of ₹100 crore or more at any time</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Unlisted public company</th><td className="border border-gray-300 p-3">Either of those, <strong>or</strong> paid-up capital of ₹50 crore or more, <strong>or</strong> deposits of ₹25 crore or more</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Listed company</th><td className="border border-gray-300 p-3">Always</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">LLP</th><td className="border border-gray-300 p-3">Not under company law</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Loans from your foreign parent do not count towards the borrowing limit, because the parent is not a bank or a public financial institution. If you cross a limit this year, appoint the auditor for next year.</p>

        <h2 id="diff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Internal and statutory audit compared</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left"><Link href="/statutory-audit-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">Statutory audit</Link></th><th scope="col" className="border border-gray-300 p-3 text-left">Internal audit</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Question it answers</th><td className="border border-gray-300 p-3">Are the accounts true and fair?</td><td className="border border-gray-300 p-3">Do our controls work, and where can money leak?</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Reports to</th><td className="border border-gray-300 p-3">Shareholders</td><td className="border border-gray-300 p-3">Board, and usually the group&apos;s audit team</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who can do it</th><td className="border border-gray-300 p-3">Independent Chartered Accountant</td><td className="border border-gray-300 p-3">Chartered Accountant, cost accountant or another professional the board chooses, including an employee</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Scope</th><td className="border border-gray-300 p-3">Set by law</td><td className="border border-gray-300 p-3">Set by you</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">When</th><td className="border border-gray-300 p-3">Once a year</td><td className="border border-gray-300 p-3">Every quarter or half-year, or one area at a time</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The firm that keeps your books should not audit its own work either. If AU Corporate runs your accounting, we will tell you to use someone else for this, and we will give them what they need.</p>

        <h2 id="risks" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where problems hide in a foreign-owned subsidiary</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">What to test</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Suppliers</th><td className="border border-gray-300 p-3">Ghost vendors, one owner behind several bidders, bank details changed without a call</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Payroll</th><td className="border border-gray-300 p-3">People on payroll who never logged in, unapproved bonuses, full and final settlements</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Expenses</th><td className="border border-gray-300 p-3">Cash claims, gifts, round-figure bills, &quot;facilitation&quot; payments</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hiring</th><td className="border border-gray-300 p-3">Referral fees and agencies linked to managers</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax and dues</th><td className="border border-gray-300 p-3">Tax deducted but paid late; provident fund paid on part of the wage</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Group charges</th><td className="border border-gray-300 p-3">Contract, invoice and proof of service for each one</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">RBI filings</th><td className="border border-gray-300 p-3">Each foreign receipt matched to a <Link href="/fla-return-filing" className="text-blue-800 font-semibold hover:underline">report</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">IT and data</th><td className="border border-gray-300 p-3">Leavers whose access is still open</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="plan" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A first-year plan that fits a small subsidiary</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Quarter</th><th scope="col" className="border border-gray-300 p-3 text-left">Focus</th><th scope="col" className="border border-gray-300 p-3 text-left">Days on site or remote</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">First</th><td className="border border-gray-300 p-3">Payments, bank approvals and vendor list</td><td className="border border-gray-300 p-3">3 to 5</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Second</th><td className="border border-gray-300 p-3">Payroll, provident fund and expenses</td><td className="border border-gray-300 p-3">3 to 5</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Third</th><td className="border border-gray-300 p-3">GST, tax deduction and RBI filings</td><td className="border border-gray-300 p-3">3</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Fourth</th><td className="border border-gray-300 p-3">Follow-up of open points, contracts and IT access</td><td className="border border-gray-300 p-3">2</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">These are planning figures for a company with 20 to 100 staff. A factory with stock needs more.</p>

        <h2 id="report" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What a useful report looks like</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Ask for no more than ten pages, with these parts:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>One page for head office: what is wrong, how serious it is, and what it could cost.</li>
          <li>A table of findings, each with the proof, the cause, the person who will fix it and a date.</li>
          <li>The sample tested, so you know what was <strong>not</strong> checked.</li>
          <li>Old findings that are still open.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">If the same finding comes back three times, the problem is not the control. It is the person or the workload.</p>

        <h2 id="group" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Linking it to your group rules</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>US-listed groups</strong> need tests of key controls for Sarbanes-Oxley. The Indian work can count if the group auditor agrees on the method first. See <Link href="/usa-to-india/audit-icofr" className="text-blue-800 font-semibold hover:underline">audit and ICOFR</Link>.</li>
          <li><strong>Anti-bribery laws</strong> such as the US FCPA and the UK Bribery Act reach the Indian company. Test gifts, agents and licence costs. Read <Link href="/usa-to-india/fcpa-anti-bribery-and-export-controls-for-indian-subsidiaries" className="text-blue-800 font-semibold hover:underline">FCPA for Indian subsidiaries</Link>.</li>
          <li><strong>A report line for staff.</strong> Whistleblowers often find what an auditor&apos;s sample misses.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Want a Second Look at Your Indian Subsidiary?"} description={"Tell us the turnover, the staff count and what worries you. We will say whether internal audit is compulsory and suggest a scope that fits."} />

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

      <GuideLeadForm title={"Want a Second Look at Your Indian Subsidiary?"} description={"Tell us the turnover, the staff count and what worries you. We will say whether internal audit is compulsory and suggest a scope that fits."} />
    </main>
  )
}
