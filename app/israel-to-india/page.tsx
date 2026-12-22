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

const PAGE_URL = "https://www.theaucorp.com/israel-to-india"

const toc = [
  { id: "ip", label: "Grant-funded IP: check this first" },
  { id: "bia", label: "What the 2026 investment agreement does" },
  { id: "sector", label: "Rules by sector" },
  { id: "papers", label: "Papers in Hebrew, English and Hindi forms" },
  { id: "tax", label: "Tax in both countries" },
  { id: "practical", label: "Practical points" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can an Israeli company own 100% of an Indian company?", a: "Yes, in most sectors without approval. Defence is limited to 74% unless the government approves more." },
  { q: "Can our Indian team develop IP funded by the Israel Innovation Authority?", a: "Perhaps, with limits. Check your approval letters and ask the Authority before core development moves." },
  { q: "Is there an investment treaty between India and Israel?", a: "Yes. A new Bilateral Investment Agreement has been in force since 4 July 2026." },
  { q: "What is the Indian tax on dividends to Israel?", a: "10% at most under the treaty." },
  { q: "Do Israeli documents need an apostille?", a: "Yes. Notarised papers go to a Magistrates' Court and public papers to the Ministry of Foreign Affairs." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Joint venture company", desc: "Control, exits and deadlock.", href: "/joint-venture-company-in-india" },
  { title: "GCC setup in India", desc: "For engineering and shared service teams.", href: "/gcc-setup-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "ESOPs for foreign-owned companies", desc: "Options for Indian staff.", href: "/esop-india-foreign-owned-companies" },
  { title: "Resident director service", desc: "For your first year.", href: "/resident-director-services-india" },
]

export default function IsraelToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Israel to India: Set Up an Indian Subsidiary as an Israeli Company"}
        description={"For Israeli companies: grant-funded IP and India, the investment agreement in force since July 2026, defence and agritech rules, apostille and 10% treaty tax."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Israel to India" }]} />

      <GuideHero
        eyebrow={"Israel to India"}
        title={"Israel to India: Set Up an Indian Subsidiary as an Israeli Company"}
        updated="22 December 2026"
        answer={<>An Israeli company can own 100% of an Indian company in most sectors, without prior approval. The two countries have a new investment protection agreement, in force since 4 July 2026. India&apos;s treaty limits tax on dividends, interest, royalties and technical fees to 10%. If your technology was funded by the Israel Innovation Authority, check the limits on moving know-how or production abroad before you give work to an Indian team.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="ip" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Grant-funded IP: check this first</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many Israeli start-ups have taken money from the <strong>Israel Innovation Authority</strong>. The approval usually limits moving know-how out of Israel, and may limit making the product abroad. An Indian subsidiary can touch both.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">What the Indian team does</th><th scope="col" className="border border-gray-300 p-3 text-left">Risk under the grant rules</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sales, support, customer onboarding</th><td className="border border-gray-300 p-3">Low</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Testing and quality work on given tasks</th><td className="border border-gray-300 p-3">Usually manageable; keep IP in Israel by contract</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Core development of the funded product</th><td className="border border-gray-300 p-3">Check first; you may need consent</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Manufacturing the funded product</th><td className="border border-gray-300 p-3">Check first; extra royalties may apply</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Owning the IP</th><td className="border border-gray-300 p-3">Needs approval and usually a payment</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Read your approval letters, then write the service agreement so that all results belong to the Israeli company from the moment they are created.</p>

        <h2 id="bia" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the 2026 investment agreement does</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The India-Israel Bilateral Investment Agreement took effect on 4 July 2026 for a first period of ten years. It protects investors of each country in the other: fair treatment, protection against taking property without payment, free transfer of funds, and a way to bring a dispute to arbitration.</p>

        <p className="text-gray-600 leading-relaxed mb-4">It does <strong>not</strong> change customs duty, tax or the ownership limits. Talks on a free trade agreement began in 2026 and are not finished.</p>

        <p className="text-gray-600 leading-relaxed mb-4">One practical point: protection goes to the investor. If you invest through a company in a third country, ask which agreement covers you.</p>

        <h2 id="sector" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Rules by sector</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Sector</th><th scope="col" className="border border-gray-300 p-3 text-left">Ownership</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software, cyber and AI</th><td className="border border-gray-300 p-3">100% without approval</td><td className="border border-gray-300 p-3">Encryption and telecom customers have their own rules</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Defence and homeland security</th><td className="border border-gray-300 p-3">Up to 74% without approval; above that with approval</td><td className="border border-gray-300 p-3">Industrial licence and security clearance</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Drip irrigation and agritech</th><td className="border border-gray-300 p-3">100% for equipment and most farm technology</td><td className="border border-gray-300 p-3">Farm land itself is generally closed to foreign investors</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Water treatment</th><td className="border border-gray-300 p-3">100%</td><td className="border border-gray-300 p-3">Mostly public tenders</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Medical devices</th><td className="border border-gray-300 p-3">100%</td><td className="border border-gray-300 p-3">Device registration needed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Diamonds</th><td className="border border-gray-300 p-3">100%</td><td className="border border-gray-300 p-3">Export and import rules apply</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Defence projects usually need an Indian partner. Read <Link href="/joint-venture-company-in-india" className="text-blue-800 font-semibold hover:underline">joint ventures in India</Link>.</p>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Papers in Hebrew, English and Hindi forms</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Company extract from the <strong>Registrar of Companies</strong> (Rasham HaChavarot).</li>
          <li>Articles, translated into English, with a <strong>notary&apos;s confirmation of the translation</strong>.</li>
          <li>Board resolution and power of attorney, signed before a notary.</li>
          <li><strong>Apostille.</strong> Papers signed by a notary are apostilled at a Magistrates&apos; Court. Papers from public bodies go to the Ministry of Foreign Affairs.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Many tech companies already have English articles because of foreign investors. If so, you save the translation and only need the notary.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax in both countries</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India takes at most <strong>10%</strong> on dividends, interest, royalties and technical fees. Israel taxes foreign dividends at the company rate of 23% and gives credit for Indian tax. If you hold 25% or more, you can usually also claim credit for the tax the Indian company paid on its profit.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Because India&apos;s company rate is about 25%, the credit often covers most of the Israeli tax. Have your Israeli accountant test it, including the rules on foreign companies controlled from Israel.</p>

        <h2 id="practical" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Practical points</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Work week.</strong> Israel works Sunday to Thursday, India Monday to Friday, often some Saturdays. You share four days. Put release days in that window.</li>
          <li><strong>Staff.</strong> There is no social security agreement. An Israeli posted to India pays Indian provident fund on the full salary.</li>
          <li><strong>Banks.</strong> Indian banks ask for the funding round chart. Send the cap table with everyone at 10% or more marked.</li>
          <li><strong>Fee.</strong> USD 750 to 1,000 with us, including Indian government fees for share capital up to ₹10 lakh. Four to six weeks from complete papers.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Taking an Israeli Company to India?"} description={"Tell us what the Indian team will do and whether you have had grants. We will plan the structure around your IP."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "PIB: India-Israel Bilateral Investment Agreement in force", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2280989" },
          { label: "Israel Innovation Authority", href: "https://innovationisrael.org.il/en/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Taking an Israeli Company to India?"} description={"Tell us what the Indian team will do and whether you have had grants. We will plan the structure around your IP."} />
    </main>
  )
}
