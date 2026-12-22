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

const PAGE_URL = "https://www.theaucorp.com/denmark-to-india"

const toc = [
  { id: "nordic", label: "Denmark is the Nordic exception" },
  { id: "green", label: "Wind, water and energy" },
  { id: "sea", label: "Shipping, ports and logistics" },
  { id: "papers", label: "From CVR to India" },
  { id: "home", label: "What Denmark does with the dividend" },
  { id: "staff", label: "Danish staff in India" },
  { id: "fee", label: "Fee" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What tax does India take on royalties paid to Denmark?", a: "Up to 20% under the treaty. Sweden, Norway and Finland have 10%." },
  { q: "What is the dividend tax from India to Denmark?", a: "15% if the Danish company holds at least 25%. Otherwise India's own rate applies in practice." },
  { q: "Can we use MitID to sign Indian company papers?", a: "No. Sign before a notary and get an apostille." },
  { q: "Can a Danish company own a wind business in India fully?", a: "Yes, renewable energy is open to 100% foreign ownership without approval." },
  { q: "Is there a social security agreement?", a: "Yes, in force. Ask Udbetaling Danmark for the certificate before the posting starts." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Manufacturing company setup", desc: "Plants, permits and incentives.", href: "/manufacturing-company-setup-in-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Project office", desc: "For one contract.", href: "/project-office-registration" },
  { title: "Loan from the parent", desc: "The 2026 RBI rules.", href: "/parent-company-loan-ecb-india" },
  { title: "Europe to India", desc: "The hub for European companies.", href: "/europe-to-india" },
]

export default function DenmarkToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Denmark to India: Set Up an Indian Subsidiary from an ApS or A/S"}
        description={"For a Danish ApS or A/S: why royalties to Denmark cost up to 20% in India, digital CVR papers, wind and shipping rules, posted staff and setup in weeks."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Denmark to India" }]} />

      <GuideHero
        eyebrow={"Denmark to India"}
        title={"Denmark to India: Set Up an Indian Subsidiary from an ApS or A/S"}
        updated="22 December 2026"
        answer={<>A Danish ApS or A/S can own 100% of an Indian company in most sectors, without prior approval. Your CVR papers are digital and available in English. Watch the tax treaty: India may take up to 20% on royalties and technical fees paid to Denmark, twice the rate for Sweden, Norway or Finland. Dividends are capped at 15% if you hold at least 25%.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="nordic" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Denmark is the Nordic exception</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Paid from India to</th><th scope="col" className="border border-gray-300 p-3 text-left">Dividends</th><th scope="col" className="border border-gray-300 p-3 text-left">Interest</th><th scope="col" className="border border-gray-300 p-3 text-left">Royalties and technical fees</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><strong>Denmark</strong></th><td className="border border-gray-300 p-3">15% from a 25% holding, else 25%</td><td className="border border-gray-300 p-3">10% to a bank, 15% other</td><td className="border border-gray-300 p-3"><strong>20%</strong></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/sweden-to-india" className="text-blue-800 font-semibold hover:underline">Sweden</Link></th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/norway-to-india" className="text-blue-800 font-semibold hover:underline">Norway</Link></th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/finland-to-india" className="text-blue-800 font-semibold hover:underline">Finland</Link></th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">India&apos;s treaty with Denmark dates from 1989 and has not been lowered like the others. Where the treaty cap is above India&apos;s own rate, the Indian rate of about 20% to 22% applies.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>What this means for you:</strong> keep licence and management fees from India modest and well documented. Price the value into products where you can. If a Swedish or Norwegian group company already owns the technology and does real work on it, that company may be the natural licensor.</p>

        <h2 id="green" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Wind, water and energy</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India and Denmark have a Green Strategic Partnership, and Danish wind companies have built plants and service teams in India, above all around Chennai. Points to check early:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>100% foreign ownership</strong> is allowed in renewable energy without approval.</li>
          <li><strong>Approved models.</strong> Wind turbines must be on the ministry&apos;s approved list before they can be connected.</li>
          <li><strong>Local content.</strong> Public tenders give preference to Indian-made goods. A selling company that only imports may not qualify.</li>
          <li><strong>Land.</strong> Turbine sites use long leases. Start title checks months before the company needs the land.</li>
        </ul>

        <h2 id="sea" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Shipping, ports and logistics</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Shipping income has its own treaty article and its own Indian rules, so do not mix it with an ordinary service company. Keep freight, agency work and back-office work in separate contracts. A crew or documentation centre in Mumbai, Chennai or Pune is a normal private limited company working for the Danish group on cost plus a margin.</p>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From CVR to India</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Order the full company report from <strong>CVR</strong> (Virk) in English.</li>
          <li>Translate the articles (vedtægter), if they are only in Danish.</li>
          <li>Sign the board resolution before a notary at the city court (byret).</li>
          <li>Get the <strong>apostille</strong> from the Legalisation Office of the Ministry of Foreign Affairs in Copenhagen, which works online.</li>
          <li>Send digital originals and one printed set. Indian banks like paper.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">MitID signatures are strong in Denmark, but Indian authorities do not accept them for these papers. A notary is needed.</p>

        <h2 id="home" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What Denmark does with the dividend</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A dividend on <strong>subsidiary shares</strong> (at least 10%) from a treaty country is normally tax-free for a Danish company. The Indian 15% is then a final cost. Before the first dividend, get a residence certificate from Skattestyrelsen, and file the <Link href="/india-withholding-tax-dtaa-rates" className="text-blue-800 font-semibold hover:underline">Indian forms</Link>.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Danish staff in India</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The social security agreement between India and Denmark is in force. Udbetaling Danmark issues the certificate of coverage. With it, the employee stays under Danish rules for the time printed on it. Without it, India charges provident fund on the full salary.</p>

        <h2 id="fee" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Fee</h2>
        <p className="text-gray-600 leading-relaxed mb-4">USD 750 to 1,000 for the whole registration, with Indian government fees for share capital up to ₹10 lakh, the bank account and the RBI filing. Danish notary and apostille fees are extra.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Coming to India from Denmark?"} description={"Tell us which fees and dividends you expect from India. We will show the tax on each and a structure that fits."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "Danish Business Authority", href: "https://danishbusinessauthority.dk/" },
          { label: "Ministry of Foreign Affairs of Denmark", href: "https://um.dk/en" },
          { label: "EPFO: social security agreements", href: "https://www.epfindia.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Coming to India from Denmark?"} description={"Tell us which fees and dividends you expect from India. We will show the tax on each and a structure that fits."} />
    </main>
  )
}
