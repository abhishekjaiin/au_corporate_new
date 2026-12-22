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

const PAGE_URL = "https://www.theaucorp.com/sweden-to-india"

const toc = [
  { id: "fast", label: "Swedish papers are among the easiest" },
  { id: "scale", label: "From Nordic scale-up to Indian team" },
  { id: "tax", label: "Tax between India and Sweden" },
  { id: "staff", label: "A shorter social security window" },
  { id: "industry", label: "Industry: telecom, trucks, bearings and defence" },
  { id: "cost", label: "Cost and time" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a Swedish AB own an Indian company fully?", a: "Yes, 100% in most sectors, on the automatic route." },
  { q: "Who issues an apostille in Sweden?", a: "A notarius publicus. The same person can certify your copies and signatures." },
  { q: "What is the tax on dividends from India to Sweden?", a: "10% at most under the treaty. The dividend is normally exempt in Sweden for a business holding." },
  { q: "How long can Swedish staff avoid Indian provident fund?", a: "For the period on the certificate of coverage, commonly up to 24 months." },
  { q: "Can we give Indian staff options in the Swedish AB?", a: "Yes, but Indian tax and exchange control rules apply, not the Swedish ones. Set up the plan before you promise a number." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "GCC setup in India", desc: "For engineering and shared service teams.", href: "/gcc-setup-india" },
  { title: "ESOPs for foreign-owned companies", desc: "Options for Indian staff.", href: "/esop-india-foreign-owned-companies" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Norway to India", desc: "For groups across the border.", href: "/norway-to-india" },
  { title: "Europe to India", desc: "The hub for European companies.", href: "/europe-to-india" },
]

export default function SwedenToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Sweden to India: Set Up an Indian Company as a Swedish AB"}
        description={"For a Swedish AB: English Bolagsverket papers, apostille by a notarius publicus, 10% treaty tax, short social security postings and scale-up hiring in India."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Sweden to India" }]} />

      <GuideHero
        eyebrow={"Sweden to India"}
        title={"Sweden to India: Set Up an Indian Company as a Swedish AB"}
        updated="22 December 2026"
        answer={<>A Swedish aktiebolag (AB) can own 100% of an Indian company in most sectors, without prior approval. The registration certificate from Bolagsverket is available in English, and a notarius publicus adds the apostille. India&apos;s treaty limits tax on dividends, interest, royalties and technical fees to 10%. Swedish staff can stay in the Swedish system under the social security agreement, though the period is shorter than in most of India&apos;s agreements.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="fast" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Swedish papers are among the easiest</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Paper</th><th scope="col" className="border border-gray-300 p-3 text-left">Source</th><th scope="col" className="border border-gray-300 p-3 text-left">Language</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registreringsbevis</th><td className="border border-gray-300 p-3">Bolagsverket</td><td className="border border-gray-300 p-3">English version available</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bolagsordning (articles)</th><td className="border border-gray-300 p-3">Bolagsverket or your own files</td><td className="border border-gray-300 p-3">Translate</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Board minutes naming the signatory</th><td className="border border-gray-300 p-3">You prepare</td><td className="border border-gray-300 p-3">Write them in English</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Passport copies</th><td className="border border-gray-300 p-3">Notarius publicus</td><td className="border border-gray-300 p-3">English</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille</th><td className="border border-gray-300 p-3">The same notarius publicus</td><td className="border border-gray-300 p-3">Added on the spot</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The notarius publicus can certify and apostille in one visit. Check the <strong>firmateckning</strong> first: if two board members must sign together, both need to be there.</p>

        <h2 id="scale" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From Nordic scale-up to Indian team</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Sweden has large industrial groups that have been in India for decades. The newer pattern is a software, games or fintech company with 50 to 300 people that wants engineers in Bengaluru, Pune or Hyderabad. For them, these are the usual surprises:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Notice periods.</strong> Experienced engineers in India often have 60 to 90 days. Start hiring before the company exists, with offers that begin later.</li>
          <li><strong>Salary structure.</strong> Pay is split into parts, and at least half must count as wages under the <Link href="/new-labour-codes-india-50-percent-wage-rule-gratuity" className="text-blue-800 font-semibold hover:underline">labour codes</Link>.</li>
          <li><strong>Share options.</strong> Swedish qualified employee stock options (kvalificerade personaloptioner) do not carry their tax benefit to India. Indian staff are taxed when they exercise. Read <Link href="/esop-india-foreign-owned-companies" className="text-blue-800 font-semibold hover:underline">ESOPs for foreign-owned companies</Link>.</li>
          <li><strong>Flat decisions.</strong> Indian law wants named directors who sign. Decide who can approve payments before the bank asks.</li>
        </ul>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax between India and Sweden</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India takes at most <strong>10%</strong> on dividends, interest, royalties and technical fees paid to Sweden. The Swedish company needs a residence certificate (hemvistintyg) from Skatteverket and must file the Indian Form 41 before the payment.</p>

        <p className="text-gray-600 leading-relaxed mb-4">In Sweden, a dividend on unlisted business shares (näringsbetingade andelar) is normally tax-free for an AB. The Indian 10% is then a real cost, because there is no Swedish tax to set it against. Some groups keep profit in India for growth and pay dividends once a year.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A shorter social security window</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India&apos;s agreement with Sweden is in force, but the exemption is commonly listed as <strong>up to 24 months</strong>, against 60 months in most of India&apos;s other agreements. Försäkringskassan issues the certificate.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Plan postings for two years or less, or budget for Indian provident fund after that. 12% from the employee and 12% from the employer on the full salary is a large sum for a senior manager.</p>

        <h2 id="industry" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Industry: telecom, trucks, bearings and defence</h2>
        <p className="text-gray-600 leading-relaxed mb-4">If you make goods, you need an <Link href="/import-export-code-india" className="text-blue-800 font-semibold hover:underline">import export code</Link> and, for many products, approval from the Bureau of Indian Standards. Test these before you ship.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Defence:</strong> foreign ownership is allowed up to 74% without approval for new licence seekers, and above that with government approval. Security clearance applies in all cases.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Green steel, grids and mining equipment:</strong> India&apos;s state incentives differ. Ask for the offer in writing before you choose the site.</p>

        <h2 id="cost" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Cost and time</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Registration, PAN, TAN, bank account and RBI filing cost USD 750 to 1,000 with us, including Indian government fees for share capital up to ₹10 lakh. From complete Swedish papers, count four to six weeks. See <Link href="/how-long-to-set-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">the week-by-week plan</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Building a Team in India from Sweden?"} description={"Tell us how many people you want and by when. We will set the order: company, bank, first hires."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "Bolagsverket", href: "https://bolagsverket.se/en" },
          { label: "Business Sweden", href: "https://www.business-sweden.com/" },
          { label: "EPFO: social security agreements", href: "https://www.epfindia.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Building a Team in India from Sweden?"} description={"Tell us how many people you want and by when. We will set the order: company, bank, first hires."} />
    </main>
  )
}
