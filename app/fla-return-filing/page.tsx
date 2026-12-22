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

const PAGE_URL = "https://www.theaucorp.com/fla-return-filing"

const toc = [
  { id: "who", label: "Who must file, and who need not" },
  { id: "figures", label: "What figures you need" },
  { id: "steps", label: "How to file on the FLAIR portal" },
  { id: "revise", label: "Audit not finished? File first, revise later" },
  { id: "late", label: "Missed a year?" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the due date for the FLA return?", a: "15 July every year, for the position at 31 March of that year." },
  { q: "Is the FLA return mandatory if there was no new foreign investment?", a: "Yes. If foreign investment is still outstanding at 31 March, the return is due, even with no change in the year." },
  { q: "What is the penalty for not filing the FLA return?", a: "A late submission fee of ₹7,500 for each return, if it is regularised within three years of the due date. After that it needs compounding." },
  { q: "Can we file with unaudited accounts?", a: "Yes. File on time with provisional figures, then ask on the portal to revise them after the audit." },
  { q: "Does an LLP file the FLA return?", a: "Yes, if it has foreign capital or has invested abroad." },
  { q: "Who signs the FLA return?", a: "An authorised person of the company submits it online. No Chartered Accountant certificate and no accounts are uploaded." },
]

const relatedCards = [
  { title: "FC-GPR filing", desc: "Report each new share issue in 30 days.", href: "/fc-gpr-filing" },
  { title: "FEMA and RBI compliance", desc: "All RBI filings, handled for you.", href: "/fema-rbi-compliance" },
  { title: "Compounding and late filings", desc: "When a late fee is not enough.", href: "/fema-compounding-late-filing" },
  { title: "Compliance calendar", desc: "Every date in the year.", href: "/compliance-calendar" },
  { title: "Loan from the parent", desc: "Another balance you report here.", href: "/parent-company-loan-ecb-india" },
  { title: "Statutory audit", desc: "The figures behind the return.", href: "/statutory-audit-indian-subsidiary" },
]

export default function FlaReturnFilingPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"FLA Return Filing for Foreign-Owned Indian Companies"}
        description={"The FLA return is due by 15 July for every Indian company with foreign investment. Who files, what figures to use, how to revise it and the late fee."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "FLA Return" }]} />

      <GuideHero
        eyebrow={"FLA return"}
        title={"FLA Return Filing for Foreign-Owned Indian Companies"}
        updated="22 December 2026"
        answer={<>The FLA return (Foreign Liabilities and Assets) is a yearly report to the Reserve Bank of India. Every Indian company or LLP that has foreign investment, or has invested abroad, files it by 15 July on the RBI&apos;s FLAIR portal. It shows the position at 31 March. You can use unaudited figures and revise them later. The fee for filing late is ₹7,500 for each return. A company files even if nothing changed in the year.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who must file, and who need not</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Situation</th><th scope="col" className="border border-gray-300 p-3 text-left">File?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign parent holds shares at 31 March</th><td className="border border-gray-300 p-3">Yes, every year</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">No new money came in this year, but old foreign shares remain</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign shares were sold in the year, but existed last March</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">LLP with foreign capital, or an Indian company with a subsidiary abroad</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Share application money received, no shares issued yet</th><td className="border border-gray-300 p-3">No</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shares held only by NRIs on a non-repatriation basis</th><td className="border border-gray-300 p-3">No</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">No foreign investment at this March or last March</th><td className="border border-gray-300 p-3">No</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Branch, liaison or project office of a foreign company</th><td className="border border-gray-300 p-3">Not this return; they have <Link href="/branch-office-fema-rbi-compliance" className="text-blue-800 font-semibold hover:underline">their own yearly certificate</Link></td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="figures" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What figures you need</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Keep these ready before you open the form.</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Balance sheet at 31 March</strong>, this year and last year. Use March figures even if your accounts close in another month.</li>
          <li><strong>Shareholding at 31 March</strong>, with the country of the direct shareholder. If a Singapore company holds the shares for a US group, report Singapore.</li>
          <li><strong>Profit, dividends paid and retained profit</strong> for the year.</li>
          <li><strong>Balances with the parent and group</strong>: trade payables, receivables and loans, including dues to the ultimate parent.</li>
          <li><strong>Sales, purchases, exports and imports</strong>, and number of employees.</li>
          <li><strong>Any investment abroad</strong> by the Indian company.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Convertible debentures and preference shares go under &quot;other capital&quot;, not equity. This is the line people most often get wrong.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to file on the FLAIR portal</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Register the company on the <a href="https://flair.rbi.org.in/" target="_blank" rel="noopener" className="text-blue-800 font-semibold hover:underline">FLAIR portal</a>. Upload a verification letter and an authority letter for the person filing.</li>
          <li>Wait for the login by email.</li>
          <li>Choose the year and fill in the sections on company details, foreign liabilities and foreign assets.</li>
          <li>Run the checks and submit. No balance sheet is attached.</li>
          <li>Save the acknowledgement. Your auditor, your bank and any future buyer will ask for it.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Register in June. In the second week of July many companies are doing the same.</p>

        <h2 id="revise" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Audit not finished? File first, revise later</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Most private companies finish the audit after July. That is no reason to be late.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>File by 15 July with provisional figures.</li>
          <li>When the audit is done, ask on the portal for permission to revise.</li>
          <li>Revise after approval, however small or large the difference is.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">There is no late fee for revising a return that was filed on time.</p>

        <h2 id="late" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Missed a year?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Situation</th><th scope="col" className="border border-gray-300 p-3 text-left">What to do</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Late, up to three years from the due date</th><td className="border border-gray-300 p-3">Get the RBI&apos;s approval on the portal, file, and pay the fee of ₹7,500 for each return</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Several years missed</th><td className="border border-gray-300 p-3">File each one, oldest first. Four missed years at the flat fee come to ₹30,000</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">More than three years late</th><td className="border border-gray-300 p-3">The late fee route closes. Plan for <Link href="/fema-compounding-late-filing" className="text-blue-800 font-semibold hover:underline">compounding</Link></td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The fee does not grow with the size of your company. Leaving it does cost more in other ways: banks ask for past acknowledgements before new share issues, loans and dividends.</p>

        <h2 id="mistakes" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Common mistakes</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Thinking <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> replaces it. FC-GPR reports one share issue. FLA reports the whole position each year.</li>
          <li>Using December figures because the group closes in December.</li>
          <li>Naming the ultimate parent&apos;s country instead of the direct shareholder&apos;s.</li>
          <li>Skipping the year in which the company had no activity.</li>
          <li>Losing the login when an employee leaves. Register a shared company email.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Have Your FLA Return Filed on Time"} description={"Send us your last balance sheet and shareholding. We will check past years as well and tell you if any return is missing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["fema-reporting", "late-fee"]} />
        <GuideSources sources={[
          { label: "RBI FAQs: FLA return", href: "https://www.rbi.org.in/Scripts/FS_FAQs.aspx?Id=95" },
          { label: "RBI FLAIR portal", href: "https://flair.rbi.org.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Have Your FLA Return Filed on Time"} description={"Send us your last balance sheet and shareholding. We will check past years as well and tell you if any return is missing."} />
    </main>
  )
}
