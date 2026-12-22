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

const PAGE_URL = "https://www.theaucorp.com/poland-to-india"

const toc = [
  { id: "first", label: "For many Polish companies, India is the first step outside Europe" },
  { id: "papers", label: "KRS, sworn translator, apostille" },
  { id: "tax", label: "Tax: good on dividends, average on services" },
  { id: "staff", label: "The cost of having no social security agreement" },
  { id: "india", label: "What to expect from the Indian side" },
  { id: "it", label: "Polish IT companies and Indian teams" },
  { id: "fee", label: "Fee" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a Polish sp. z o.o. own 100% of an Indian company?", a: "Yes, in most sectors. A second shareholder must hold at least one share." },
  { q: "Where do we get the apostille in Poland?", a: "For company papers, at the Ministry of Foreign Affairs." },
  { q: "What tax does India take on dividends to Poland?", a: "10% at most. Royalties and technical fees are capped at 15%." },
  { q: "Is there a social security agreement between India and Poland?", a: "No. Posted staff pay Indian provident fund on the full salary." },
  { q: "Should we open a company or start with a distributor?", a: "Start with a distributor if sales are not proven. Open your own company when service, stock or price control starts to matter." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Trademark registration", desc: "Protect the brand before launch.", href: "/trademark-registration-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Project office", desc: "For one contract.", href: "/project-office-registration" },
  { title: "Joint venture company", desc: "Control, exits and deadlock.", href: "/joint-venture-company-in-india" },
  { title: "Europe to India", desc: "The hub for European companies.", href: "/europe-to-india" },
]

export default function PolandToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Poland to India: Set Up an Indian Company from a Polish Sp. z o.o."}
        description={"For a Polish sp. z o.o. or S.A.: KRS extract and apostille in Warsaw, 10% dividend and 15% royalty tax, no staff cover, and structures for a first India deal."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Poland to India" }]} />

      <GuideHero
        eyebrow={"Poland to India"}
        title={"Poland to India: Set Up an Indian Company from a Polish Sp. z o.o."}
        updated="22 December 2026"
        answer={<>A Polish sp. z o.o. or S.A. can own 100% of an Indian company in most sectors, without prior approval. You need a KRS extract, sworn English translations and apostilles. India&apos;s treaty limits tax to 10% on dividends and interest and 15% on royalties and technical fees. There is no social security agreement, so staff sent to India pay Indian provident fund from the first day.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="first" className="text-2xl font-bold text-gray-900 mt-12 mb-4">For many Polish companies, India is the first step outside Europe</h2>
        <p className="text-gray-600 leading-relaxed mb-4">That makes the choice of structure more important than the paperwork. Match it to what you have today:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">You have today</th><th scope="col" className="border border-gray-300 p-3 text-left">Sensible first step</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">One Indian distributor</th><td className="border border-gray-300 p-3">Written contract, registered trademark, no company yet</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A distributor that sells well</th><td className="border border-gray-300 p-3">Own import and service company beside the distributor</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A mining, rail or defence contract</th><td className="border border-gray-300 p-3"><Link href="/project-office-registration" className="text-blue-800 font-semibold hover:underline">Project office</Link>, or a joint venture if the tender needs a local maker</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A plan to hire Indian IT staff</th><td className="border border-gray-300 p-3">Private limited company from the start</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Register your <Link href="/trademark-registration-india" className="text-blue-800 font-semibold hover:underline">trademark in India</Link> before the first distributor contract. If the distributor files it first, getting it back takes years.</p>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">KRS, sworn translator, apostille</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Paper</th><th scope="col" className="border border-gray-300 p-3 text-left">Who issues or certifies it</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Current KRS extract (odpis)</th><td className="border border-gray-300 p-3">National Court Register, online</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Articles (umowa spółki or statut)</th><td className="border border-gray-300 p-3">Notary</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shareholder or board resolution</th><td className="border border-gray-300 p-3">You; check the articles for limits on foreign investments</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Translation into English</th><td className="border border-gray-300 p-3">Sworn translator (tłumacz przysięgły)</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille</th><td className="border border-gray-300 p-3">Ministry of Foreign Affairs in Warsaw for most papers</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Papers from schools and some other bodies go to other offices for the apostille. Company papers go to the ministry.</p>

        <p className="text-gray-600 leading-relaxed mb-4">If your sp. z o.o. has a two-person representation rule, both must sign the Indian forms.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax: good on dividends, average on services</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment to Poland</th><th scope="col" className="border border-gray-300 p-3 text-left">Highest Indian tax</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty</th><td className="border border-gray-300 p-3">15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical service fee</th><td className="border border-gray-300 p-3">15%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Poland&apos;s own exemption for foreign dividends is mainly for the EU, the EEA and Switzerland. For India, expect to pay Polish tax and claim a <strong>credit</strong> for Indian tax. With a holding large enough, credit for the tax on the Indian company&apos;s profit may also be possible under the treaty or Polish law. Ask your doradca podatkowy to model this before the first dividend.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The cost of having no social security agreement</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Example: posted manager, ₹3,00,000 a month</th><th scope="col" className="border border-gray-300 p-3 text-left">With an agreement</th><th scope="col" className="border border-gray-300 p-3 text-left">Poland, no agreement</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian provident fund, employee 12%</th><td className="border border-gray-300 p-3">None</td><td className="border border-gray-300 p-3">₹36,000</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian provident fund, employer 12%</th><td className="border border-gray-300 p-3">None</td><td className="border border-gray-300 p-3">₹36,000</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">ZUS at home</th><td className="border border-gray-300 p-3">Continues</td><td className="border border-gray-300 p-3">May continue</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">That is ₹72,000 a month on top of the salary. Three ways to lower it: post for short periods, hire a local manager, or use a local contract with Indian pay and no Polish contributions, if Polish rules allow.</p>

        <h2 id="india" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to expect from the Indian side</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Two shareholders and two directors, one of whom lives in India for 182 days in the year.</li>
          <li>No real minimum capital. We suggest enough for the first six months, for example ₹5 to 10 lakh.</li>
          <li>Złoty transfers are often converted twice. Send euros or dollars to keep the amount clear for <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">the RBI filing</Link>.</li>
          <li>The Indian year ends on 31 March. If yours ends in December, plan a second set of figures.</li>
        </ul>

        <h2 id="it" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Polish IT companies and Indian teams</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Polish software houses use India for capacity, night cover or Asian clients. If the client is in the EU and the data is personal, an Indian team opening that data counts as a transfer outside the EU. You need standard contractual clauses and a risk check. Do this before the first login, not after the client asks.</p>

        <h2 id="fee" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Fee</h2>
        <p className="text-gray-600 leading-relaxed mb-4">USD 750 to 1,000, including Indian government fees for share capital up to ₹10 lakh. It covers registration, PAN, TAN, bank account and RBI filing.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"First Step into India from Poland?"} description={"Tell us what you sell in India now. We will tell you if you need a company yet, and what it costs if you do."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "KRS search", href: "https://wyszukiwarka-krs.ms.gov.pl/" },
          { label: "Polish Investment and Trade Agency", href: "https://www.paih.gov.pl/en/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"First Step into India from Poland?"} description={"Tell us what you sell in India now. We will tell you if you need a company yet, and what it costs if you do."} />
    </main>
  )
}
