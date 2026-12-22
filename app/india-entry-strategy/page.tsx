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

const PAGE_URL = "https://www.theaucorp.com/india-entry-strategy"

const toc = [
  { id: "one", label: "Decision 1: do you need an entity yet?" },
  { id: "two", label: "Decision 2: which structure?" },
  { id: "three", label: "Decision 3: which state?" },
  { id: "four", label: "Decision 4: how will money go in and come out?" },
  { id: "five", label: "Decision 5: who will run it?" },
  { id: "six", label: "Decision 6: what if it does not work?" },
  { id: "undo", label: "What is hard to undo" },
  { id: "service", label: "How our India entry service works" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is an India entry strategy?", a: "It is a plan that settles the structure, state, funding, people and exit before a company is registered in India." },
  { q: "What is the best way to enter the Indian market?", a: "For a company that will hire or sell in India, a wholly owned private limited company. For a small test, sell from abroad or hire through an employer of record first." },
  { q: "Can I test India without a company?", a: "Yes. You can sell from abroad, use a distributor or hire through an employer of record. Check the tax position, because staff with authority to sign contracts can create a taxable presence." },
  { q: "Which state is best for a foreign company in India?", a: "The one where your people and customers are. Tax on profit is the same in every state. Stamp duty, labour rules and incentives differ." },
  { q: "Do I need a local partner in India?", a: "Not in most sectors. Foreign companies can own 100% without a partner, except where a sector has a limit." },
  { q: "When should we move from an employer of record to our own company?", a: "Compare costs once you plan for about ten people, or sooner if the team creates intellectual property or meets customers." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "When you are ready to file.", href: "/company-registration-in-india" },
  { title: "Registration consultants", desc: "What we do for you.", href: "/company-registration-consultants-india" },
  { title: "Setup cost", desc: "Fees and what is included.", href: "/cost-of-setting-up-a-subsidiary-in-india" },
  { title: "100% foreign ownership", desc: "Limits by sector.", href: "/can-a-foreign-company-own-100-percent-of-an-indian-company" },
  { title: "Joint venture", desc: "Sharing ownership with a partner.", href: "/joint-venture-company-in-india" },
  { title: "GCC setup", desc: "A captive team for the group.", href: "/gcc-setup-india" },
  { title: "Buying an Indian company", desc: "Compare it with starting fresh.", href: "/acquire-indian-company" },
]

export default function IndiaEntryStrategyPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"India Entry Strategy: Six Decisions Before You Register a Company"}
        description={"An India entry strategy for foreign companies in six decisions: test or commit, structure, state, funding, people and exit. With costs that are hard to undo."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "India Entry Strategy" }]} />

      <GuideHero
        eyebrow={"India entry consulting"}
        title={"India Entry Strategy: Six Decisions Before You Register a Company"}
        updated="22 December 2026"
        answer={<>A good India entry strategy answers six questions before any form is filed: do you need an entity yet, which structure, which state, how will money go in, who will run it, and how would you get out. The order matters, because some choices are costly to undo. For most companies the answer is a wholly owned private limited company, funded with share capital for 12 to 18 months.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="one" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Decision 1: do you need an entity yet?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Option</th><th scope="col" className="border border-gray-300 p-3 text-left">Use it when</th><th scope="col" className="border border-gray-300 p-3 text-left">Limit</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sell from abroad</th><td className="border border-gray-300 p-3">You are testing demand</td><td className="border border-gray-300 p-3">Watch for tax presence and <Link href="/oidar-gst-registration-india" className="text-blue-800 font-semibold hover:underline">GST on digital sales</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Distributor or agent</th><td className="border border-gray-300 p-3">Local stock and service matter more than control</td><td className="border border-gray-300 p-3">You do not own the customer</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/hire-employees-in-india-without-a-company" className="text-blue-800 font-semibold hover:underline">Employer of record</Link></th><td className="border border-gray-300 p-3">You need one to ten people quickly</td><td className="border border-gray-300 p-3">Cost per person is high; ownership of work needs care</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Liaison office</th><td className="border border-gray-300 p-3">You want presence, not income</td><td className="border border-gray-300 p-3">Cannot earn anything</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Subsidiary</th><td className="border border-gray-300 p-3">You will hire, sell or build</td><td className="border border-gray-300 p-3">Yearly compliance begins</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A useful rule: once you plan more than about ten people, or any Indian revenue, compare the cost of your own company.</p>

        <h2 id="two" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Decision 2: which structure?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A subsidiary keeps risk in India, pays the domestic company rate and can be sold. A <Link href="/branch-office-registration" className="text-blue-800 font-semibold hover:underline">branch</Link> puts the parent&apos;s own balance sheet behind Indian contracts and pays 35% plus surcharge and cess. A <Link href="/joint-venture-company-in-india" className="text-blue-800 font-semibold hover:underline">joint venture</Link> brings a partner&apos;s licences or land, and shares your control. Compare them in <Link href="/subsidiary-vs-branch-vs-liaison-office-vs-llp" className="text-blue-800 font-semibold hover:underline">our structure guide</Link>.</p>

        <h2 id="three" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Decision 3: which state?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">If you need</th><th scope="col" className="border border-gray-300 p-3 text-left">Look at</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software and product engineers</th><td className="border border-gray-300 p-3"><Link href="/company-registration-in-bengaluru" className="text-blue-800 font-semibold hover:underline">Bengaluru</Link>, <Link href="/company-registration-in-hyderabad" className="text-blue-800 font-semibold hover:underline">Hyderabad</Link>, <Link href="/company-registration-in-pune" className="text-blue-800 font-semibold hover:underline">Pune</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Finance, media and banks</th><td className="border border-gray-300 p-3"><Link href="/company-registration-in-mumbai" className="text-blue-800 font-semibold hover:underline">Mumbai</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Head office near government and embassies</th><td className="border border-gray-300 p-3"><Link href="/company-registration-in-delhi" className="text-blue-800 font-semibold hover:underline">Delhi</Link>, <Link href="/company-registration-in-gurugram" className="text-blue-800 font-semibold hover:underline">Gurugram</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Electronics and large support teams</th><td className="border border-gray-300 p-3"><Link href="/company-registration-in-noida" className="text-blue-800 font-semibold hover:underline">Noida</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Cars, components and export manufacturing</th><td className="border border-gray-300 p-3"><Link href="/company-registration-in-chennai" className="text-blue-800 font-semibold hover:underline">Chennai</Link>, Pune, Gujarat</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">You can hire in any state from one company. But moving the registered office to another state later needs approval and several months, so choose the first one with care.</p>

        <h2 id="four" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Decision 4: how will money go in and come out?</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Share capital</strong> is simple and can stay as long as you like. It comes back only through dividends, a buyback, a capital reduction or a sale.</li>
          <li><strong>A loan from the parent</strong> can be repaid, but it must meet the RBI&apos;s rules on cost, term and use.</li>
          <li><strong>Fees for services</strong> pay the Indian company each month when it works for the parent. The price must be at market level.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Decide the way out first. A tax treaty between India and your country may cut the tax on dividends, interest and fees. See <Link href="/taxes-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">bringing profits home</Link> and <Link href="/funding-instruments-india-ccd-ccps-convertible-notes" className="text-blue-800 font-semibold hover:underline">funding options</Link>.</p>

        <h2 id="five" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Decision 5: who will run it?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">You need a director who lives in India, a person who can sign at the bank, and someone who answers to head office. In the first year these are often three different people. Write down what each may do alone and what needs head office approval. Do not give one new hire all three roles.</p>

        <h2 id="six" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Decision 6: what if it does not work?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Closing an Indian company takes months, not weeks. Strike-off suits a company with no debts. A company with staff, tax disputes or loans needs a formal liquidation. Clean yearly filings make either route shorter. Read <Link href="/how-to-close-an-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">how to close a subsidiary</Link> before you open one.</p>

        <h2 id="undo" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What is hard to undo</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Choice</th><th scope="col" className="border border-gray-300 p-3 text-left">Cost of changing it</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Wrong structure</th><td className="border border-gray-300 p-3">A new registration, and staff and contracts moved</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Wrong state</th><td className="border border-gray-300 p-3">Approval and several months</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Money sent without a clear label</th><td className="border border-gray-300 p-3">RBI reporting problems, late fees or <Link href="/case-studies/china-subsidiary-fema-compounding" className="text-blue-800 font-semibold hover:underline">compounding</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A partner given 50%</th><td className="border border-gray-300 p-3">Deadlock, or a buyout</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A purpose clause that is too narrow</th><td className="border border-gray-300 p-3">Resolution and filing; the bank may hold payments</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A name without a trademark check</th><td className="border border-gray-300 p-3">A new name and a new brand</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="service" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How our India entry service works</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>One free call.</strong> You explain the plan. We tell you if an Indian company is even needed.</li>
          <li><strong>A short written note.</strong> Structure, state, funding route, tax on the way out, people and cost.</li>
          <li><strong>Registration.</strong> The same team files the company, so nothing is lost between advice and action.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Start with the guide for your country: <Link href="/usa-to-india" className="text-blue-800 font-semibold hover:underline">USA</Link>, <Link href="/uk-to-india" className="text-blue-800 font-semibold hover:underline">UK</Link>, <Link href="/singapore-to-india" className="text-blue-800 font-semibold hover:underline">Singapore</Link>, <Link href="/germany-to-india" className="text-blue-800 font-semibold hover:underline">Germany</Link>, <Link href="/japan-to-india" className="text-blue-800 font-semibold hover:underline">Japan</Link>, <Link href="/australia-to-india" className="text-blue-800 font-semibold hover:underline">Australia</Link> or <Link href="/uae-to-india" className="text-blue-800 font-semibold hover:underline">UAE</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Plan Your India Entry"} description={"Tell us what you want from India in the next two years. You will get a straight answer, even if it is \"not yet\"."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "ecb", "companies"]} />
        <GuideSources sources={[
          { label: "Invest India", href: "https://www.investindia.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Plan Your India Entry"} description={"Tell us what you want from India in the next two years. You will get a straight answer, even if it is \"not yet\"."} />
    </main>
  )
}
