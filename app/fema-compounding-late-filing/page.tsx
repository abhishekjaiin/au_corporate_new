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

const PAGE_URL = "https://www.theaucorp.com/fema-compounding-late-filing"

const toc = [
  { id: "which", label: "Late fee or compounding?" },
  { id: "fee", label: "How the late submission fee is worked out" },
  { id: "amount", label: "How much compounding costs" },
  { id: "process", label: "The process in seven steps" },
  { id: "before", label: "Before you apply: what to know" },
  { id: "case", label: "A case we handled" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is compounding under FEMA?", a: "It is a settlement with the RBI. You accept that a foreign exchange rule was broken, pay a fixed amount and the matter closes without a court case." },
  { q: "How long does compounding take?", a: "The RBI must pass an order within 180 days of a complete application. Collecting old records and correcting filings before that often takes one to three months." },
  { q: "Can a late FC-GPR be fixed without compounding?", a: "Yes, if it is reported within three years of the due date and the only problem is the delay. You pay the late submission fee." },
  { q: "Is compounding a criminal record?", a: "No. FEMA breaches are civil matters. The order is published, so expect a buyer or an investor to ask about it." },
  { q: "Who pays, the parent or the Indian company?", a: "Usually the Indian company, because it made the late report. If a resident seller or buyer missed a share transfer report, that person applies." },
]

const relatedCards = [
  { title: "FC-GPR filing", desc: "Do it on time: 30 days from issue.", href: "/fc-gpr-filing" },
  { title: "FLA return", desc: "The yearly report due on 15 July.", href: "/fla-return-filing" },
  { title: "FEMA and RBI compliance", desc: "Our filing and correction service.", href: "/fema-rbi-compliance" },
  { title: "Case study: 14 breaches", desc: "How one subsidiary was cleared.", href: "/case-studies/china-subsidiary-fema-compounding" },
  { title: "Share capital", desc: "The 60-day rule and how to follow it.", href: "/share-capital-for-indian-subsidiary" },
  { title: "Buying an Indian company", desc: "Check these gaps before you sign.", href: "/acquire-indian-company" },
]

export default function FemaCompoundingLateFilingPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"FEMA Late Filing and Compounding: Fix Missed RBI Filings"}
        description={"Missed FC-GPR, FC-TRS or FLA? See when a late submission fee is enough, when RBI compounding is needed, how the amount is worked out and how long it takes."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "FEMA Compounding" }]} />

      <GuideHero
        eyebrow={"FEMA corrections"}
        title={"FEMA Late Filing and Compounding: Fix Missed RBI Filings"}
        updated="22 December 2026"
        answer={<>A missed RBI filing can nearly always be fixed. If you only filed late, and less than three years have passed, you pay a late submission fee: ₹7,500 plus 0.025% of the amount for each year. If the delay is longer, or you broke a rule such as the 60-day limit to issue shares, you apply to the RBI for compounding. It is a settlement: you admit the breach, pay an amount and get a certificate. The RBI decides within 180 days of a complete application.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="which" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Late fee or compounding?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">What went wrong</th><th scope="col" className="border border-gray-300 p-3 text-left">Usual fix</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">FC-GPR, FC-TRS or similar form filed late, within three years</th><td className="border border-gray-300 p-3">Late submission fee</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">FLA return filed late, within three years</th><td className="border border-gray-300 p-3">Late submission fee, flat ₹7,500</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Any of these more than three years late</th><td className="border border-gray-300 p-3">Compounding</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shares not issued within 60 days, and money not returned in time</th><td className="border border-gray-300 p-3">Compounding</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shares issued or sold below fair value</th><td className="border border-gray-300 p-3">Correct the price, then compounding</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign money taken in a sector that needed approval</th><td className="border border-gray-300 p-3">Get approval or unwind, then compounding</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Loan drawn without a loan registration number</th><td className="border border-gray-300 p-3">Regularise with the bank, then compounding</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Suspected money laundering or a case with the Enforcement Directorate</th><td className="border border-gray-300 p-3">Not open to normal compounding. Get a lawyer</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="fee" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How the late submission fee is worked out</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><strong>₹7,500 + (0.025% × amount × years of delay)</strong></p>

        <p className="text-gray-600 leading-relaxed mb-4">Example: ₹5 crore of shares reported two years late.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>0.025% of ₹5 crore is ₹12,500 a year, so ₹25,000 for two years.</li>
          <li>Add ₹7,500. The fee is <strong>₹32,500</strong>.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Returns that do not report a flow of money, such as the FLA, cost a flat ₹7,500 each. The bank or the RBI tells you the amount after you file, and you pay online.</p>

        <h2 id="amount" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How much compounding costs</h2>
        <p className="text-gray-600 leading-relaxed mb-4">You pay an application fee of ₹10,000 plus 18% GST. The settlement amount follows the RBI&apos;s published guide.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Type of breach</th><th scope="col" className="border border-gray-300 p-3 text-left">Guide amount</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Late reporting</th><td className="border border-gray-300 p-3">₹10,000, plus a yearly amount: ₹2,500 for ₹10 to 40 lakh, ₹7,000 for ₹40 lakh to 1 crore, ₹50,000 for ₹1 to 10 crore, ₹1 lakh for ₹10 to 100 crore</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Missed yearly return</th><td className="border border-gray-300 p-3">₹10,000 for each return</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Late issue of shares or late refund</th><td className="border border-gray-300 p-3">₹30,000 plus 0.30% of the amount in the first year, rising with time to 0.75%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Other breaches</th><td className="border border-gray-300 p-3">₹50,000 plus 0.50% to 0.75% of the amount</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Example 1.</strong> ₹5 crore of shares reported four years late: ₹10,000 + (4 × ₹50,000) = about <strong>₹2.1 lakh</strong>.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Example 2.</strong> ₹5 crore received and shares issued one year late: ₹30,000 + 0.30% = about <strong>₹1.8 lakh</strong>.</p>

        <p className="text-gray-600 leading-relaxed mb-4">The RBI can set a different figure based on the facts. The law allows up to three times the amount involved, but the guide amounts are far lower.</p>

        <h2 id="process" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The process in seven steps</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Find everything.</strong> Check every foreign receipt, share issue and yearly return since incorporation. One application can cover several breaches.</li>
          <li><strong>Fix the filings first.</strong> The RBI will not compound until late forms are filed and shares or refunds are sorted out.</li>
          <li><strong>Write the application.</strong> Explain what happened, when and why, with dates and amounts.</li>
          <li><strong>File it</strong> on the RBI&apos;s PRAVAAH portal or on paper, with the fee. Foreign investment cases go to the RBI office for your registered address.</li>
          <li><strong>Answer questions.</strong> A hearing is optional and held online.</li>
          <li><strong>Get the order</strong> within 180 days of a complete application.</li>
          <li><strong>Pay within 15 days.</strong> If you miss this date, the application is treated as if it was never made. The RBI then issues a certificate.</li>
        </ol>

        <h2 id="before" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Before you apply: what to know</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>A company cannot compound the same kind of breach again within three years. List them all in one go.</li>
          <li>The RBI publishes a summary of each order on its website, with the company&apos;s name.</li>
          <li>You can apply by yourself before anyone asks. That is better than waiting for a notice.</li>
          <li>Breaches that cannot be put into money, and serious cases, may be sent elsewhere.</li>
          <li>Do not sell shares, bring in new funds or <Link href="/how-to-close-an-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">close the company</Link> before you know the position. The bank will ask.</li>
        </ul>

        <h2 id="case" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A case we handled</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A Chinese-owned subsidiary had 14 breaches, from late share reports to late share issues. We rebuilt the timeline, completed the filings and obtained the compounding orders. Read the <Link href="/case-studies/china-subsidiary-fema-compounding" className="text-blue-800 font-semibold hover:underline">case study</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Worried About a Missed RBI Filing?"} description={"Send us the dates money came in and shares were issued. We will tell you if a late fee is enough or if you need compounding, and the likely amount."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["fema", "late-fee", "fema-reporting"]} />
        <GuideSources sources={[
          { label: "RBI Master Direction: Compounding of Contraventions under FEMA", href: "https://www.rbi.org.in/Scripts/BS_ViewMasterDirections.aspx?id=12839" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Worried About a Missed RBI Filing?"} description={"Send us the dates money came in and shares were issued. We will tell you if a late fee is enough or if you need compounding, and the likely amount."} />
    </main>
  )
}
