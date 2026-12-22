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

const PAGE_URL = "https://www.theaucorp.com/austria-to-india"

const toc = [
  { id: "fit", label: "Why Austrian companies come to India" },
  { id: "papers", label: "Your Austrian papers, one by one" },
  { id: "tax", label: "Money back to Austria" },
  { id: "staff", label: "Sending an Austrian engineer" },
  { id: "eu", label: "What the EU-India trade agreement changes" },
  { id: "money", label: "Paying in the capital" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can an Austrian GmbH own 100% of an Indian company?", a: "Yes, in most sectors and without prior approval. India needs two shareholders, so a second group company or a nominee holds one share." },
  { q: "Can a FlexCo be the shareholder?", a: "Yes. Indian forms list it as a foreign company. Attach the Firmenbuch extract, because the FlexCo is new and Indian banks may ask what it is." },
  { q: "Do Austrian documents need an apostille for India?", a: "Yes. Austria is in the Apostille Convention, so an apostille replaces embassy legalisation." },
  { q: "What tax does India take from dividends to Austria?", a: "At most 10% under the treaty, if the Austrian company gives its tax residence certificate and Form 41 before payment." },
  { q: "Do Austrian staff pay Indian provident fund?", a: "Not during the period on a valid certificate of coverage from Austria." },
  { q: "Do we have to travel to India?", a: "Usually not. Papers are signed in Austria. Some banks ask for a video call or a visit." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Europe to India", desc: "The hub for European companies.", href: "/europe-to-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Germany to India", desc: "For groups with a German arm.", href: "/germany-to-india" },
  { title: "Seconded staff: GST and tax", desc: "When head office pays the salary.", href: "/secondment-to-india-gst-tax" },
  { title: "Project office", desc: "For one contract in India.", href: "/project-office-registration" },
]

export default function AustriaToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Austria to India: Set Up an Indian Subsidiary as an Austrian Company"}
        description={"For an Austrian GmbH, FlexCo or AG entering India: Firmenbuch papers and apostille, 10% treaty tax, posted staff cover, Austrian exemption and full steps."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Austria to India" }]} />

      <GuideHero
        eyebrow={"Austria to India"}
        title={"Austria to India: Set Up an Indian Subsidiary as an Austrian Company"}
        updated="22 December 2026"
        answer={<>An Austrian GmbH, FlexCo or AG can own 100% of an Indian private limited company in most sectors, with no approval before investing. You need a Firmenbuch extract and signed papers, translated into English and apostilled in Austria. Expect four to six weeks once the papers are ready. The India-Austria tax treaty limits Indian tax on dividends, interest, royalties and technical fees to 10%.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="fit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why Austrian companies come to India</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Around 160 Austrian companies are reported to be active in India. Most are not household names. They are specialists: hydropower, rail technology, steel plant equipment, tunnelling, packaging, crystal, sensors and medical devices.</p>

        <p className="text-gray-600 leading-relaxed mb-4">That shapes the setup. An Austrian company usually comes with one of three plans:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Plan</th><th scope="col" className="border border-gray-300 p-3 text-left">Usual structure</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Serve Indian customers of your machines: spare parts, repair, commissioning</th><td className="border border-gray-300 p-3">Private limited company with an import code</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">One contract, such as a dam, metro or steel plant</th><td className="border border-gray-300 p-3"><Link href="/project-office-registration" className="text-blue-800 font-semibold hover:underline">Project office</Link>, closed when the contract ends</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Engineering or software team for the group</th><td className="border border-gray-300 p-3">Private limited company working on cost plus a margin</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Your Austrian papers, one by one</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Firmenbuch extract</strong> (Firmenbuchauszug), recent and officially certified. It proves the company exists and who may sign.</li>
          <li><strong>Articles</strong> (Gesellschaftsvertrag or Satzung).</li>
          <li><strong>Shareholder or management resolution</strong> to invest in India and name a signatory.</li>
          <li><strong>Passport and address proof</strong> of the directors, notarised.</li>
          <li><strong>Translation into English</strong> by a court-certified interpreter (allgemein beeideter Dolmetscher).</li>
          <li><strong>Apostille.</strong> Court papers and notarial deeds go through the regional court (Landesgericht). Other papers may go to a different authority, so ask your notary first.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Austria and India are both in the Apostille Convention, so no embassy stamp is needed. Check who may sign: &quot;kollektivvertretungsbefugt&quot; means two people must sign together, and one signature will be rejected in India.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Money back to Austria</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment from India</th><th scope="col" className="border border-gray-300 p-3 text-left">Highest Indian tax under the treaty</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical service fee</th><td className="border border-gray-300 p-3">10%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Without the treaty papers, India charges about 20% to 22%. To get 10%, the Austrian company gives an <strong>Ansässigkeitsbescheinigung</strong> (tax residence certificate) from its Finanzamt and files the Indian Form 41 before the payment. See <Link href="/india-withholding-tax-dtaa-rates" className="text-blue-800 font-semibold hover:underline">the full procedure</Link>.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>On the Austrian side,</strong> a dividend from a foreign subsidiary can be exempt from corporate tax if you hold at least 10% for one year. Indian tax already paid on an exempt dividend is then usually a final cost, not a credit. A low-tax and passive-income test exists too. A normal Indian operating company, taxed at about 25%, rarely fails it, but have your Steuerberater confirm.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sending an Austrian engineer</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India and Austria have a social security agreement in force. A posted employee with a <strong>certificate of coverage</strong> from the Austrian health insurance fund stays in the Austrian system and pays no Indian provident fund for the period on the certificate. Without it, 12% from the employee and 12% from the employer is due on the full salary from day one.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Commissioning engineers need the right visa. A business visa covers meetings, not hands-on work over months. Long stays can also create a taxable presence for the Austrian company, so track days for each project.</p>

        <h2 id="eu" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the EU-India trade agreement changes</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The EU and India finished talks in January 2026 and signed on 16 December 2026. It is <strong>not in force yet</strong>. Until it is, Austrian machinery pays today&apos;s Indian customs duty. If your India price depends on lower duty, put a price review in contracts that run beyond 2027.</p>

        <h2 id="money" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Paying in the capital</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Send euros from the Austrian company&apos;s own bank account to the new Indian account, and write &quot;share capital&quot; as the purpose. The Indian company issues shares within 60 days and files <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> within 30 days of issue. Austrian companies may also have to report foreign holdings to the Oesterreichische Nationalbank, depending on size.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Our fee is USD 750 to 1,000, including Indian government fees for share capital up to ₹10 lakh. Notary, translation and apostille costs in Austria are extra.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Planning to Enter India from Austria?"} description={"Send us your Firmenbuch extract and your plan. We will check who must sign, list the papers and give you a fixed fee."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "Austrian Embassy in New Delhi", href: "https://www.bmeia.gv.at/en/" },
          { label: "Advantage Austria: India", href: "https://www.advantageaustria.org/in/Startseite.en.html" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Planning to Enter India from Austria?"} description={"Send us your Firmenbuch extract and your plan. We will check who must sign, list the papers and give you a fixed fee."} />
    </main>
  )
}
