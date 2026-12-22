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

const PAGE_URL = "https://www.theaucorp.com/place-of-effective-management-india"

const toc = [
  { id: "who", label: "Who should worry" },
  { id: "test", label: "How the test works" },
  { id: "signs", label: "Habits that raise or lower the risk" },
  { id: "video", label: "Video calls and founders who travel" },
  { id: "result", label: "What happens if POEM is in India" },
  { id: "check", label: "A yearly check in 20 minutes" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What does POEM mean in income tax?", a: "Place of effective management: the place where the key management and commercial decisions for the business as a whole are in substance made." },
  { q: "Does POEM apply to small companies?", a: "The tax department does not apply it to foreign companies with turnover or gross receipts of ₹50 crore or less in a financial year." },
  { q: "Does having an Indian subsidiary create POEM for the parent?", a: "No, not on its own. The question is where the parent's own key decisions are made. An ordinary subsidiary run by local managers does not change that." },
  { q: "Can a US company with Indian founders be resident in India?", a: "Yes. If the founders run it from India and turnover is above the limit, it can be. US law will still treat it as a US company, so both countries may tax it." },
  { q: "Is POEM checked every year?", a: "Yes. Residence is decided separately for each tax year on the facts of that year." },
]

const relatedCards = [
  { title: "Permanent establishment risk", desc: "The other way India taxes a foreign company.", href: "/usa-to-india/dtaa-pe-risk" },
  { title: "Withholding tax and treaty rates", desc: "Tax on payments out of India.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "GCC setup in India", desc: "Regional teams and who decides what.", href: "/gcc-setup-india" },
  { title: "UAE to India", desc: "For groups with a Gulf holding company.", href: "/uae-to-india" },
  { title: "Singapore to India", desc: "For groups with a Singapore holding company.", href: "/singapore-to-india" },
  { title: "Corporate tax, GST and transfer pricing", desc: "Opinions and yearly reviews.", href: "/corporate-tax-gst-transfer-pricing" },
]

export default function PlaceOfEffectiveManagementIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Place of Effective Management (POEM) in India"}
        description={"A foreign company run from India can become tax resident there. The ₹50 crore limit, the active business test and board habits that change the risk."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Place of Effective Management" }]} />

      <GuideHero
        eyebrow={"Company tax residence"}
        title={"Place of Effective Management (POEM) in India"}
        updated="22 December 2026"
        answer={<>A company registered abroad becomes tax resident in India if its place of effective management (POEM) is in India in that year. That is where the key decisions for the whole business are, in substance, made. India can then tax its worldwide profit, at the 35% foreign company rate plus surcharge and cess. The rule is not applied to a company with turnover of ₹50 crore or less in the year. It mostly affects foreign companies whose founders or directors live in India.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who should worry</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your set-up</th><th scope="col" className="border border-gray-300 p-3 text-left">Risk</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A US, German or Japanese group with its own board and managers abroad, and an Indian subsidiary</th><td className="border border-gray-300 p-3">Low</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A Singapore, UAE or US holding company whose founders live in India</th><td className="border border-gray-300 p-3">High</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A foreign company with an Indian parent that approves every decision</th><td className="border border-gray-300 p-3">High</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A regional office in India that supports group companies across Asia</th><td className="border border-gray-300 p-3">Low, if it follows group policy</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A foreign company with turnover of ₹50 crore or less</th><td className="border border-gray-300 p-3">The tax department does not apply the rule</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">POEM is not the same as permanent establishment. A permanent establishment lets India tax <strong>part</strong> of a foreign company&apos;s profit. POEM makes the <strong>whole company</strong> resident. Read about <Link href="/usa-to-india/dtaa-pe-risk" className="text-blue-800 font-semibold hover:underline">permanent establishment</Link> if you only have staff or an office in India.</p>

        <h2 id="test" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How the test works</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><strong>Step 1. Is the business active outside India?</strong> It is, if in the average of this year and the two before it:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>passive income is no more than half of total income. This covers interest, royalties, dividends, rent and capital gains, and trading income where both purchase and sale are with group companies</li>
          <li>less than half of the assets are in India</li>
          <li>less than half of the employees are in India or resident there</li>
          <li>less than half of the payroll cost is for those employees</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Step 2, if active.</strong> The company is treated as managed outside India if most board meetings are held outside India. This fails if the board only signs what someone in India has decided.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Step 3, if not active.</strong> The tax office looks for the people who really make the key decisions, then for the place where they make them.</p>

        <h2 id="signs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Habits that raise or lower the risk</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Raises the risk</th><th scope="col" className="border border-gray-300 p-3 text-left">Lowers it</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The board approves papers by email, with no questions</th><td className="border border-gray-300 p-3">Directors discuss, change and sometimes refuse proposals</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">All directors live in India</th><td className="border border-gray-300 p-3">Most directors live abroad and know the business</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Budgets, prices and hiring are decided by the Indian parent</th><td className="border border-gray-300 p-3">The foreign company&apos;s own managers decide them</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank approvals come from India</th><td className="border border-gray-300 p-3">Approvers are abroad</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Minutes are written in India after the event</th><td className="border border-gray-300 p-3">Minutes are written where the meeting took place</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">One person in India can overrule everyone</th><td className="border border-gray-300 p-3">Written limits on who decides what</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Shareholders can still vote on matters the law reserves for them, such as appointing directors or selling the company. That alone does not move the management to India.</p>

        <h2 id="video" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Video calls and founders who travel</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The place where a meeting is held counts for less when people join by video. Officers then ask where the decision-makers usually are.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Hold the main meetings of the year in person, abroad.</li>
          <li>Keep travel records of the directors.</li>
          <li>If the founder must live in India, appoint a chief executive abroad with real authority.</li>
          <li>Do not backdate. Phone, email and travel data are easy to compare.</li>
        </ul>

        <h2 id="result" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What happens if POEM is in India</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Worldwide profit is taxed in India</strong> at 35% plus surcharge and cess, which is about 36.4% to 38.2%.</li>
          <li><strong>Tax paid abroad</strong> can usually be credited, under a treaty or Indian law.</li>
          <li><strong>Special rules</strong> set the opening values of assets and old losses in the first year.</li>
          <li><strong>Deductions at source and returns</strong> apply as for a foreign company that is resident.</li>
          <li><strong>Two countries may both claim the company.</strong> Many treaties now ask the two tax offices to agree on one, which can take years.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">An officer cannot decide this alone. The guidelines require approval from a senior officer first, then from a panel, and the company must be heard.</p>

        <h2 id="check" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A yearly check in 20 minutes</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Was turnover above ₹50 crore?</li>
          <li>Do we pass all four parts of the active business test?</li>
          <li>Where were the board meetings, and who was in the room?</li>
          <li>Name the five largest decisions of the year. Who made each one, and where?</li>
          <li>Is the evidence in one folder?</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">If question 4 points to India, change how decisions are made now. The test is applied fresh each year.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Is Your Foreign Company Really Managed Abroad?"} description={"Send us the directors, where they live and last year's turnover. We will run the test with you and tell you what to change."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Is Your Foreign Company Really Managed Abroad?"} description={"Send us the directors, where they live and last year's turnover. We will run the test with you and tell you what to change."} />
    </main>
  )
}
