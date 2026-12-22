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

const PAGE_URL = "https://www.theaucorp.com/norway-to-india"

const toc = [
  { id: "tepa", label: "What the EFTA agreement gives you now" },
  { id: "blue", label: "Ships, seafood and offshore" },
  { id: "papers", label: "Papers from Brønnøysund" },
  { id: "tax", label: "10% in India, and then?" },
  { id: "staff", label: "Posting staff" },
  { id: "funds", label: "If a fund or state body stands behind you" },
  { id: "fee", label: "Fee and time" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Does Norway have a trade agreement with India?", a: "Yes. The EFTA-India agreement has been in force since 1 October 2025." },
  { q: "Can a Norwegian AS own 100% of an Indian company?", a: "Yes, in most sectors without prior approval." },
  { q: "What is the Indian tax on dividends to Norway?", a: "10% at most under the treaty." },
  { q: "Are Indian dividends tax-free in Norway?", a: "Largely, if you have held at least 10% for two years. Before that, they may be taxed with a credit." },
  { q: "Do Norwegian staff pay Indian provident fund?", a: "Not with a certificate of coverage from NAV, for the period on it." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Switzerland to India", desc: "The other large EFTA country.", href: "/switzerland-to-india" },
  { title: "Import export code", desc: "Needed before goods move.", href: "/import-export-code-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Project office", desc: "For one vessel or plant.", href: "/project-office-registration" },
  { title: "Europe to India", desc: "The hub for European companies.", href: "/europe-to-india" },
]

export default function NorwayToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Norway to India: Set Up an Indian Company as a Norwegian AS"}
        description={"For a Norwegian AS: what the India-EFTA agreement in force since October 2025 gives you, 10% treaty tax, maritime and energy rules, papers and staff cover."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Norway to India" }]} />

      <GuideHero
        eyebrow={"Norway to India"}
        title={"Norway to India: Set Up an Indian Company as a Norwegian AS"}
        updated="22 December 2026"
        answer={<>A Norwegian AS can own 100% of an Indian company in most sectors, without prior approval. Norway has an advantage over EU countries today: its trade agreement with India, through EFTA, has been in force since 1 October 2025. The tax treaty limits Indian tax on dividends, interest, royalties and technical fees to 10%, and a social security agreement covers posted staff.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="tepa" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the EFTA agreement gives you now</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Norway, Switzerland, Iceland and Liechtenstein signed the Trade and Economic Partnership Agreement (TEPA) with India. EU companies are still waiting for theirs to start.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Topic</th><th scope="col" className="border border-gray-300 p-3 text-left">What to do</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Customs duty on goods from Norway</th><td className="border border-gray-300 p-3">Look up your tariff code; cuts come in steps over several years</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Proof of origin</th><td className="border border-gray-300 p-3">Keep the origin declaration with the shipping papers, or you pay the normal duty</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Services</th><td className="border border-gray-300 p-3">Check the commitments for your sector</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Investment help</th><td className="border border-gray-300 p-3">India has a desk for investors from EFTA countries</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">EFTA states also set a goal of USD 100 billion of investment in India over 15 years. It is a goal for the countries together. It places no duty on your company.</p>

        <h2 id="blue" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Ships, seafood and offshore</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Business</th><th scope="col" className="border border-gray-300 p-3 text-left">Points to check in India</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ship design and equipment</th><td className="border border-gray-300 p-3">100% ownership is open; service engineers need the right visa</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ship management and crewing</th><td className="border border-gray-300 p-3">Licence for recruiting seafarers</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Salmon and other seafood</th><td className="border border-gray-300 p-3">Food safety registration, import permits and cold chain</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Offshore wind and hydropower</th><td className="border border-gray-300 p-3">Public tenders with local content rules</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Oil and gas services</th><td className="border border-gray-300 p-3">Special tax rules for foreign service companies</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">For a single vessel, rig or power contract, a <Link href="/project-office-registration" className="text-blue-800 font-semibold hover:underline">project office</Link> may be enough. For steady sales and service, use a subsidiary.</p>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Papers from Brønnøysund</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Firmaattest</strong> from the Brønnøysund Register Centre. Order the English version.</li>
          <li>Articles (vedtekter), translated by a state-authorised translator.</li>
          <li>Board resolution naming the signatory. Check the signature right (signatur) against the firmaattest.</li>
          <li>Passport copies certified by a <strong>notarius publicus</strong>. This is usually done at the district court or, in some areas, the County Governor.</li>
          <li><strong>Apostille</strong> from the County Governor (Statsforvalteren).</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Book the notary early in summer and before Christmas. Offices run with few staff in July.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">10% in India, and then?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India charges at most <strong>10%</strong> on the four main payments. In Norway, the exemption method (fritaksmetoden) covers dividends from outside the EEA only if you hold <strong>at least 10% for two years</strong> and the country is not a low-tax one. A small part of the dividend, 3%, is still taxed in many cases.</p>

        <p className="text-gray-600 leading-relaxed mb-4">So avoid a large dividend from India in the first two years, unless your adviser has checked the timing. A <Link href="/parent-company-loan-ecb-india" className="text-blue-800 font-semibold hover:underline">loan from the parent</Link> for part of the funding can bring cash back earlier as interest.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Posting staff</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Norway&apos;s agreement with India has been in force since 2015. NAV issues the certificate of coverage. The employee stays in the Norwegian National Insurance scheme and pays no Indian provident fund for the period shown.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Tax is a separate matter. An employee who works in India pays Indian income tax on that work after a certain number of days, and Norwegian rules on long stays abroad may then apply.</p>

        <h2 id="funds" className="text-2xl font-bold text-gray-900 mt-12 mb-4">If a fund or state body stands behind you</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many Norwegian companies have public or fund owners. Indian banks ask who controls the investor. A state or a widely held fund has no single owner of 10% or more, so prepare a short letter that explains this and names the senior manager. It prevents weeks of questions when you open the account.</p>

        <h2 id="fee" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Fee and time</h2>
        <p className="text-gray-600 leading-relaxed mb-4">USD 750 to 1,000 with us, including Indian government fees for share capital up to ₹10 lakh. Four to six weeks from complete papers. <Link href="/india-subsidiary-registration" className="text-blue-800 font-semibold hover:underline">What is included</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Taking a Norwegian Business to India?"} description={"Tell us what you sell and whether goods will move. We will check TEPA, tax and the right structure in one call."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "EFTA: India", href: "https://www.efta.int/" },
          { label: "Brønnøysund Register Centre", href: "https://www.brreg.no/en/" },
          { label: "EPFO: social security agreements", href: "https://www.epfindia.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Taking a Norwegian Business to India?"} description={"Tell us what you sell and whether goods will move. We will check TEPA, tax and the right structure in one call."} />
    </main>
  )
}
