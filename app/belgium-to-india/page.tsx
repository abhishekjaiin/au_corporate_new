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

const PAGE_URL = "https://www.theaucorp.com/belgium-to-india"

const toc = [
  { id: "three", label: "One country, three languages, one set of papers" },
  { id: "apostille", label: "The electronic apostille" },
  { id: "diamonds", label: "Diamonds: Antwerp, Surat and Mumbai" },
  { id: "pharma", label: "Pharma, biotech and chemicals" },
  { id: "tax", label: "What India takes and what Belgium does" },
  { id: "staff", label: "Posted staff" },
  { id: "time", label: "Time and cost" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is a Belgian electronic apostille accepted in India?", a: "It is valid under the convention. Send the checking link with a printed copy, because some banks still want paper." },
  { q: "What tax applies to dividends from India to Belgium?", a: "15% at most. Belgium can then exempt the dividend if the DBI/RDT conditions are met." },
  { q: "Can a Belgian company buy an Indian pharma company?", a: "Yes, up to 74% without approval. More than that needs government approval." },
  { q: "Do Belgian staff in India pay provident fund?", a: "Not with a certificate of coverage from the RSZ/ONSS, for the period it covers." },
  { q: "How long does setup take from Belgium?", a: "Six to eight weeks in total, including translation and apostille." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Buying an Indian company", desc: "Price rules, checks and forms.", href: "/acquire-indian-company" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Netherlands to India", desc: "For groups with a Dutch holding.", href: "/netherlands-to-india" },
  { title: "Seconded staff: GST and tax", desc: "When head office pays the salary.", href: "/secondment-to-india-gst-tax" },
  { title: "Europe to India", desc: "The hub for European companies.", href: "/europe-to-india" },
]

export default function BelgiumToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Belgium to India: Set Up a Subsidiary as a Belgian BV, SRL, NV or SA"}
        description={"For a Belgian BV/SRL or NV/SA: digital apostille, three-language papers, diamond and pharma rules, 15% dividend tax, the 10% royalty rate and posted staff."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Belgium to India" }]} />

      <GuideHero
        eyebrow={"Belgium to India"}
        title={"Belgium to India: Set Up a Subsidiary as a Belgian BV, SRL, NV or SA"}
        updated="22 December 2026"
        answer={<>A Belgian BV/SRL or NV/SA can own 100% of an Indian company in most sectors, without prior approval. Belgium issues apostilles electronically, which saves time. Papers in Dutch, French or German need an English translation. India&apos;s treaty tax is 15% on dividends and 10% on royalties and technical fees. A certificate of coverage keeps posted staff in the Belgian social security system.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="three" className="text-2xl font-bold text-gray-900 mt-12 mb-4">One country, three languages, one set of papers</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Your articles may be in Dutch, French or German, depending on the region. India accepts English only. To avoid delays:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Use the <strong>same company name</strong> in every paper. If your company has a Dutch and a French name, choose one and mention the other in the resolution.</li>
          <li>BV and SRL are the same form, and so are NV and SA. Indian officers may not know this, so we add a short note.</li>
          <li>Take the extract from the <strong>Crossroads Bank for Enterprises (KBO/BCE)</strong> and the publication in the Belgian Official Gazette.</li>
          <li>Have a <strong>sworn translator</strong> listed in the national register do the translation.</li>
        </ul>

        <h2 id="apostille" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The electronic apostille</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The Federal Public Service Foreign Affairs handles apostilles through its <strong>eLegalization</strong> system. The result is a digital apostille that can be checked online.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Indian banks and officers sometimes ask for a paper copy with a stamp. Send the digital file with the link to the checking page and a printed copy. This saves days of questions.</p>

        <h2 id="diamonds" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Diamonds: Antwerp, Surat and Mumbai</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The Antwerp trade has close ties with India, and many families run businesses on both sides. If you work in diamonds, three points come before the company form:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Related parties.</strong> Trade between an Antwerp company and an Indian company of the same family needs <Link href="/corporate-tax-gst-transfer-pricing" className="text-blue-800 font-semibold hover:underline">transfer pricing</Link> papers. Rough and polished prices are hard to compare, so keep valuation records for each parcel.</li>
          <li><strong>Payment time.</strong> India sets time limits for import payments and export receipts. Long family credit can break them.</li>
          <li><strong>Investor status.</strong> A family member of Indian origin may invest as an individual on other terms. Read <Link href="/company-registration-in-india-for-nri" className="text-blue-800 font-semibold hover:underline">registration for NRIs</Link>.</li>
        </ul>

        <h2 id="pharma" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Pharma, biotech and chemicals</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Activity</th><th scope="col" className="border border-gray-300 p-3 text-left">Foreign ownership in India</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">New pharma plant</th><td className="border border-gray-300 p-3">100% without approval</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Buying an existing pharma company</th><td className="border border-gray-300 p-3">Up to 74% without approval; above that, government approval</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Chemicals</th><td className="border border-gray-300 p-3">100% for most; industrial licence for some hazardous ones</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Clinical research and lab services</th><td className="border border-gray-300 p-3">100%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A new plant and a purchase are treated very differently. If you plan to buy, read <Link href="/acquire-indian-company" className="text-blue-800 font-semibold hover:underline">buying an Indian company</Link> before you sign a term sheet.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What India takes and what Belgium does</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment</th><th scope="col" className="border border-gray-300 p-3 text-left">Highest Indian tax</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3">15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">15%, or 10% on a bank loan</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty and technical fee</th><td className="border border-gray-300 p-3">10%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The 10% on royalties comes from an old Indian notification that lowered the treaty&apos;s 20%. A newer protocol has also been reported, so check the text on the day of payment.</p>

        <p className="text-gray-600 leading-relaxed mb-4">In Belgium, a dividend can be fully deductible (DBI/RDT) if you hold 10% or €2.5 million for a year and the subsidiary is normally taxed. India&apos;s rate of about 25% usually meets that last test.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Posted staff</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Belgium was the first country to have a social security agreement with India in force, in 2009. Get the certificate of coverage from the National Social Security Office (RSZ/ONSS) before the posting starts. Give a copy to the Indian company, which needs it for its provident fund records.</p>

        <h2 id="time" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Time and cost</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Allow two weeks for papers and translation, then four to six weeks in India. Our fee of USD 750 to 1,000 includes Indian government fees for share capital up to ₹10 lakh. <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">See the full cost</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Setting Up in India from Belgium?"} description={"Send us your KBO/BCE number and your plan. We will prepare the English papers list and a fixed fee."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "Belgium FPS Foreign Affairs: legalisation", href: "https://diplomatie.belgium.be/en" },
          { label: "EPFO: social security agreements", href: "https://www.epfindia.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Setting Up in India from Belgium?"} description={"Send us your KBO/BCE number and your plan. We will prepare the English papers list and a fixed fee."} />
    </main>
  )
}
