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

const PAGE_URL = "https://www.theaucorp.com/annual-cost-of-running-a-subsidiary-in-india"

const toc = [
  { id: "lines", label: "Every yearly cost line" },
  { id: "budgets", label: "Three sample budgets" },
  { id: "up", label: "What pushes the cost up" },
  { id: "save", label: "What you can skip or delay in year one" },
  { id: "compare", label: "Five questions to ask before you accept a quote" },
  { id: "first-year", label: "The first year costs more" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What does a dormant company cost each year?", a: "It still needs accounts, an audit, a tax return, Registrar filings and the RBI yearly return if it has foreign shareholders. The work is small, so ask for a reduced fixed fee. If you will not use the company for two years, compare the cost of closing it." },
  { q: "Is an audit compulsory with no revenue?", a: "Yes. Every Indian company must have its accounts audited each year, whatever its size or sales." },
  { q: "What does a transfer pricing report cost?", a: "It depends on how many types of dealings there are with the group and whether benchmarks need to be built. We quote a fixed fee in writing after seeing the list of dealings." },
  { q: "Can one firm do everything?", a: "One firm can do accounting, tax, payroll, Registrar and RBI filings. The statutory auditor must be independent from whoever keeps the books." },
  { q: "Do Indian government fees change the yearly cost?", a: "Regular yearly filing fees are small. Late fees are not: Registrar forms carry a daily charge and RBI filings a late submission fee." },
  { q: "When is the money due during the year?", a: "Accounting and payroll are monthly. Audit, tax and Registrar work falls between April and November, so plan the larger part of the fee for those months." },
]

const relatedCards = [
  { title: "Setup cost", desc: "One-time fees before the first year.", href: "/cost-of-setting-up-a-subsidiary-in-india" },
  { title: "Accounting service", desc: "What the monthly fee covers.", href: "/accounting-reporting-audit-support" },
  { title: "Taxes a subsidiary pays", desc: "Rates and due dates in one table.", href: "/taxes-for-indian-subsidiary" },
  { title: "Change your provider", desc: "How to move firms without a gap.", href: "/switch-compliance-provider-india" },
  { title: "Outsourced accounting", desc: "Hire, outsource or mix.", href: "/accounting-outsourcing-india" },
  { title: "Statutory audit", desc: "What the auditor checks and when.", href: "/statutory-audit-indian-subsidiary" },
]

export default function AnnualCostOfRunningASubsidiaryInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Annual Cost of Running a Subsidiary in India: What You Pay For Each Year"}
        description={"What an Indian subsidiary costs each year: accounting from USD 240 a month, plus audit, tax, Registrar and RBI filings. With three sample budgets."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Annual Running Cost" }]} />

      <GuideHero
        eyebrow={"Running costs"}
        title={"Annual Cost of Running a Subsidiary in India: What You Pay For Each Year"}
        updated="22 December 2026"
        answer={<>Accounting starts at USD 240 a month with AU Corporate, or USD 2,880 a year. On top come the statutory audit, the tax return, the transfer pricing report, Registrar filings and the yearly RBI return. We quote those as one fixed yearly fee, because they depend on turnover, staff and dealings with the parent. Audit and filings are due every year, even with no revenue.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="lines" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Every yearly cost line</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Cost line</th><th scope="col" className="border border-gray-300 p-3 text-left">Who needs it</th><th scope="col" className="border border-gray-300 p-3 text-left">How it is priced</th><th scope="col" className="border border-gray-300 p-3 text-left">When</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Monthly accounting</th><td className="border border-gray-300 p-3">Every company</td><td className="border border-gray-300 p-3">From USD 240 a month</td><td className="border border-gray-300 p-3">Monthly</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Statutory audit</th><td className="border border-gray-300 p-3">Every company, even with no sales</td><td className="border border-gray-300 p-3">Fixed fee in writing; depends on turnover and transactions</td><td className="border border-gray-300 p-3">After 31 March</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Income tax return</th><td className="border border-gray-300 p-3">Every company</td><td className="border border-gray-300 p-3">Fixed fee in writing</td><td className="border border-gray-300 p-3">31 October, or 30 November with a transfer pricing report</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Transfer pricing report, Form 48</th><td className="border border-gray-300 p-3">Every company that deals with its foreign parent or group</td><td className="border border-gray-300 p-3">Fixed fee in writing; depends on the number and type of dealings</td><td className="border border-gray-300 p-3">31 October</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registrar filings, AOC-4 and MGT-7</th><td className="border border-gray-300 p-3">Every company</td><td className="border border-gray-300 p-3">Yearly secretarial fee</td><td className="border border-gray-300 p-3">Within 30 and 60 days of the annual meeting</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Four board meetings and the annual meeting</th><td className="border border-gray-300 p-3">Every company</td><td className="border border-gray-300 p-3">Part of the yearly secretarial fee</td><td className="border border-gray-300 p-3">Through the year</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">RBI yearly return (FLA)</th><td className="border border-gray-300 p-3">Every company with foreign investment</td><td className="border border-gray-300 p-3">Part of the yearly fee</td><td className="border border-gray-300 p-3">15 July</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST returns</th><td className="border border-gray-300 p-3">Companies registered for GST</td><td className="border border-gray-300 p-3">Part of the monthly fee where agreed</td><td className="border border-gray-300 p-3">Monthly or quarterly</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Payroll, provident fund and salary tax returns</th><td className="border border-gray-300 p-3">Companies with staff</td><td className="border border-gray-300 p-3">By number of employees</td><td className="border border-gray-300 p-3">Monthly</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Resident director</th><td className="border border-gray-300 p-3">Companies with no director living in India</td><td className="border border-gray-300 p-3">Yearly fee in writing</td><td className="border border-gray-300 p-3">Yearly</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registered office address</th><td className="border border-gray-300 p-3">Companies with no office</td><td className="border border-gray-300 p-3">Yearly fee in writing</td><td className="border border-gray-300 p-3">Yearly</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">One quote covers the lines you need. You approve it before any work starts, and it does not change during the year unless the scope changes.</p>

        <h2 id="budgets" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Three sample budgets</h2>
        <p className="text-gray-600 leading-relaxed mb-4">These show which lines apply. Use them to compare quotes from any firm, because a low quote often leaves lines out.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Cost line</th><th scope="col" className="border border-gray-300 p-3 text-left">A: no activity yet</th><th scope="col" className="border border-gray-300 p-3 text-left">B: 5 staff, bills the parent</th><th scope="col" className="border border-gray-300 p-3 text-left">C: 25 staff, Indian and foreign customers</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Accounting</th><td className="border border-gray-300 p-3">From USD 2,880 a year; less work, so ask for a smaller scope</td><td className="border border-gray-300 p-3">From USD 2,880 a year</td><td className="border border-gray-300 p-3">Quoted; more invoices and expense claims</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Statutory audit</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax return</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Transfer pricing report</th><td className="border border-gray-300 p-3">Only if there were dealings with the group</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes, with more benchmarking</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax audit</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Depends on turnover</td><td className="border border-gray-300 p-3">Likely</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registrar filings and meetings</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">RBI yearly return</th><td className="border border-gray-300 p-3">Yes, once shares are issued</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST returns</th><td className="border border-gray-300 p-3">Only if registered</td><td className="border border-gray-300 p-3">Yes, exports of services are zero-rated</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Payroll filings</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">5 people</td><td className="border border-gray-300 p-3">25 people</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Resident director and address</th><td className="border border-gray-300 p-3">If you have neither</td><td className="border border-gray-300 p-3">Often still needed</td><td className="border border-gray-300 p-3">Usually replaced by your own manager and office</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Salaries, rent and employer contributions are separate. See <Link href="/cost-of-hiring-employees-in-india" className="text-blue-800 font-semibold hover:underline">the cost of hiring employees in India</Link>.</p>

        <h2 id="up" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What pushes the cost up</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Many small transactions.</strong> A hundred expense claims take longer than ten large invoices.</li>
          <li><strong>Two reporting standards.</strong> Accounts in Indian rules and again in US GAAP or IFRS for the parent.</li>
          <li><strong>Several types of group dealings.</strong> Services, loans, royalties and cost recharges each need their own support in the transfer pricing report.</li>
          <li><strong>More than one state.</strong> Each state with an office needs its own GST registration.</li>
          <li><strong>Late or missing records.</strong> Clean-up work costs more than regular work.</li>
          <li><strong>Missed filings.</strong> The late fee for a missed FC-GPR starts at ₹7,500 and grows with the amount and the delay. See <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">how it is worked out</Link>.</li>
        </ul>

        <h2 id="save" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What you can skip or delay in year one</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>GST registration</strong>, if you have no taxable sales in India and no other trigger. Check before you invoice the parent, because exports also need the right paperwork.</li>
          <li><strong>Your own office.</strong> Start with a registered address and remote staff, then lease when the team is known.</li>
          <li><strong>Large share capital.</strong> More capital means more stamp duty. See <Link href="/share-capital-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">share capital</Link>.</li>
          <li><strong>Separate firms.</strong> One firm for accounting, tax, payroll and filings avoids paying twice to explain the same thing.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">What you cannot skip: the audit, the tax return, the Registrar filings and the RBI yearly return.</p>

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Five questions to ask before you accept a quote</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Is the statutory audit included? If so, who signs it? The auditor must be independent from the firm that keeps the books.</li>
          <li>Is the transfer pricing report included, and for how many types of dealings?</li>
          <li>Are government fees included?</li>
          <li>What happens if you add ten employees in July?</li>
          <li>Who answers a tax notice, and what does that cost?</li>
        </ol>

        <h2 id="first-year" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The first year costs more</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Add the one-time setup fee of USD 750 to 1,000, which includes Indian government fees and stamp duty for share capital up to ₹10 lakh. The first year also has extra steps: the first auditor, share certificates, the commencement declaration and the first RBI filing. See <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">the cost of setting up a subsidiary</Link> for that side, and <Link href="/compliance-calendar" className="text-blue-800 font-semibold hover:underline">the compliance calendar</Link> for every date.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Want One Yearly Number?"} description={"Tell us the turnover, the headcount and how you deal with the parent. You get one fixed yearly fee in writing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "fema-reporting", "late-fee"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Want One Yearly Number?"} description={"Tell us the turnover, the headcount and how you deal with the parent. You get one fixed yearly fee in writing."} />
    </main>
  )
}
