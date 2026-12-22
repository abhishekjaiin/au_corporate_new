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

const PAGE_URL = "https://www.theaucorp.com/ireland-to-india"

const toc = [
  { id: "who", label: "Two kinds of Irish parent" },
  { id: "owner", label: "Should Ireland or the US own the Indian company?" },
  { id: "exempt", label: "Ireland's dividend exemption since 2025" },
  { id: "papers", label: "Papers from Dublin" },
  { id: "model", label: "How the Indian company earns" },
  { id: "staff", label: "People moving between Ireland and India" },
  { id: "steps", label: "Time and fee" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can an Irish company own 100% of an Indian subsidiary?", a: "Yes, in most sectors, with no approval before investing." },
  { q: "Do Irish documents need an apostille for India?", a: "Yes, from the Department of Foreign Affairs. No translation is needed." },
  { q: "What tax does India charge on dividends to Ireland?", a: "10% at most under the treaty, if the Irish company has a tax residence certificate and real substance." },
  { q: "Is an Indian dividend taxed in Ireland?", a: "It can be exempt under the participation exemption that began on 1 January 2025, if the conditions are met." },
  { q: "Our parent is American and we have an Irish company. Which should invest?", a: "Usually the one that owns the IP and orders the work. Compare tax, substance and exit plans before you decide." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "GCC setup in India", desc: "For engineering and shared service teams.", href: "/gcc-setup-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "USA to India", desc: "If the US parent will invest.", href: "/usa-to-india" },
  { title: "UK to India", desc: "For groups with a UK arm.", href: "/uk-to-india" },
  { title: "EU VAT and OSS", desc: "If you also sell online.", href: "/eu-vat-oss-registration-non-eu-saas" },
]

export default function IrelandToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Ireland to India: Set Up an Indian Subsidiary from an Irish Company"}
        description={"For Irish Ltd and DAC companies, and US groups with an Irish parent: CRO papers, apostille in Dublin, 10% treaty tax, the 2025 dividend exemption and IP."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Ireland to India" }]} />

      <GuideHero
        eyebrow={"Ireland to India"}
        title={"Ireland to India: Set Up an Indian Subsidiary from an Irish Company"}
        updated="22 December 2026"
        answer={<>An Irish Ltd, DAC or plc can own 100% of an Indian company in most sectors without prior approval. All your papers are already in English, so there is no translation, only a notary and an apostille from the Department of Foreign Affairs. India&apos;s treaty with Ireland limits tax on dividends, interest, royalties and technical fees to 10%. Since 2025, Ireland can exempt dividends from an Indian subsidiary.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two kinds of Irish parent</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Irish-owned company</th><th scope="col" className="border border-gray-300 p-3 text-left">Irish company in a US or other group</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Typical plan</th><td className="border border-gray-300 p-3">First engineers, support or sales in India</td><td className="border border-gray-300 p-3">Move the Indian team under the Irish IP or sales company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Main question</th><td className="border border-gray-300 p-3">How much does it cost and how fast is it?</td><td className="border border-gray-300 p-3">Should Ireland or the US own the Indian company?</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Real owner to report</th><td className="border border-gray-300 p-3">Irish founders and funds</td><td className="border border-gray-300 p-3">People behind the top company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Main risk</th><td className="border border-gray-300 p-3">No board control over a small team</td><td className="border border-gray-300 p-3">Tax authorities ask what the Irish company really does</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If you are in the second group, decide the owner before you register. Changing it later means a share transfer, a valuation and possibly tax in India.</p>

        <h2 id="owner" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Should Ireland or the US own the Indian company?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Irish parent</th><th scope="col" className="border border-gray-300 p-3 text-left">US parent</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian tax on dividends</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">15% from a 10% voting share, else 25%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian tax on royalties</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">Up to 15%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Social security agreement with India</th><td className="border border-gray-300 p-3">None</td><td className="border border-gray-300 p-3">None</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Where the work is ordered from</th><td className="border border-gray-300 p-3">Good fit if Ireland owns the IP</td><td className="border border-gray-300 p-3">Good fit if the US owns it</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The lower Irish rates count only if the Irish company is the real owner of the income and has people and decisions in Ireland. A company with only a postal address can lose the treaty rate.</p>

        <h2 id="exempt" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Ireland&apos;s dividend exemption since 2025</h2>
        <p className="text-gray-600 leading-relaxed mb-4">From 1 January 2025, an Irish company can choose an exemption for dividends from a foreign subsidiary in the EU or in a treaty country. India is one. You need at least 5% for 12 months, among other conditions.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Before this, Irish companies worked with foreign tax credits. If your India plan was drawn up before 2025, update it. Compare the exemption with the credit for the year, because Indian tax on an exempt dividend is usually not credited.</p>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Papers from Dublin</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Certificate of incorporation and constitution from the <strong>CRO</strong>. Ask for certified copies.</li>
          <li>Letter of status or a recent company printout showing the directors.</li>
          <li>Board resolution with the name of the signatory.</li>
          <li>Notary public for signatures and passport copies. A solicitor&apos;s stamp is not the same thing.</li>
          <li><strong>Apostille</strong> from the Department of Foreign Affairs in Dublin or Cork.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">With no translation needed, Irish papers are often ready within a week. That is one to two weeks faster than from most of Europe.</p>

        <h2 id="model" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How the Indian company earns</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Most Irish tech and life science companies use a <strong>service agreement</strong>. The Indian company does the work, the Irish company owns the results and pays cost plus a margin. Make sure that:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>the contract assigns all IP to the Irish company, and each Indian employee assigns IP to the Indian company;</li>
          <li>the margin is supported by a yearly <Link href="/corporate-tax-gst-transfer-pricing" className="text-blue-800 font-semibold hover:underline">transfer pricing</Link> report;</li>
          <li>the Indian company files a <Link href="/gst-lut-export-refund-india" className="text-blue-800 font-semibold hover:underline">GST letter of undertaking</Link>, so its exports carry no GST;</li>
          <li>R&amp;D claims in Ireland are checked, because work done by a group company in India has limits.</li>
        </ul>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">People moving between Ireland and India</h2>
        <p className="text-gray-600 leading-relaxed mb-4">There is no social security agreement. An Irish employee posted to India pays provident fund there on the full salary, and PRSI may continue at home. Ireland is also home to many Indian professionals. If one of your team wants to move back, hiring them through the new Indian company is simpler than a posting. Until it exists, look at <Link href="/hire-employees-in-india-without-a-company" className="text-blue-800 font-semibold hover:underline">hiring without a company</Link>.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Time and fee</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Week 1: papers and name. Weeks 2 to 4: registration, PAN and TAN. Weeks 4 to 6: bank account, capital and RBI filing. Our fee is USD 750 to 1,000, with Indian government fees for share capital up to ₹10 lakh.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Setting Up in India from Ireland?"} description={"Send us your group chart. We will tell you which company should own the Indian one, and start with a fixed fee."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "Companies Registration Office", href: "https://cro.ie/" },
          { label: "Department of Foreign Affairs: authenticating documents", href: "https://www.ireland.ie/en/dfa/" },
          { label: "Revenue Commissioners", href: "https://www.revenue.ie/en/Home.aspx" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Setting Up in India from Ireland?"} description={"Send us your group chart. We will tell you which company should own the Indian one, and start with a fixed fee."} />
    </main>
  )
}
