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

const PAGE_URL = "https://www.theaucorp.com/switzerland-to-india"

const toc = [
  { id: "glance", label: "Switzerland to India at a glance" },
  { id: "tepa", label: "What the trade agreement changes for an investor" },
  { id: "documents", label: "Documents and the cantonal apostille" },
  { id: "tax", label: "Dividends and the most-favoured-nation story" },
  { id: "staff", label: "Swiss staff: 72 months of cover" },
  { id: "sectors", label: "Sectors and places" },
  { id: "ip", label: "Protecting Swiss know-how" },
  { id: "data", label: "Swiss data law and India" },
  { id: "steps", label: "Steps and timing" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What does TEPA change for investors?", a: "It lowers Indian duty on many Swiss goods and sets an investment goal for the EFTA states, with a contact point for investors. It does not change ownership rules, tax or company filings." },
  { q: "What is the dividend tax rate from India to Switzerland?", a: "10% under the treaty. The 5% rate once claimed through the most-favoured-nation clause does not apply." },
  { q: "Which office issues the apostille?", a: "The state chancellery of the canton where the paper was issued or notarised. The Federal Chancellery in Bern handles only federal papers." },
  { q: "How long can Swiss staff stay in AHV?", a: "Up to 72 months under the India-Switzerland agreement, with a certificate of coverage." },
  { q: "Is Switzerland part of the India-EU trade agreement?", a: "No. Switzerland uses TEPA, which is already in force. The India-EU agreement was signed in December 2026 and is not in force yet." },
  { q: "Can a GmbH own an Indian company?", a: "Yes. Both a GmbH and an AG can hold up to 100% in most sectors. A nominee holds one share, because Indian law needs two shareholders." },
]

const relatedCards = [
  { title: "Europe to India", desc: "EU countries, trade and GDPR.", href: "/europe-to-india" },
  { title: "Manufacturing setup", desc: "Plant, land and approvals.", href: "/manufacturing-company-setup-in-india" },
  { title: "Germany to India", desc: "For German group companies.", href: "/germany-to-india" },
  { title: "Annual running cost", desc: "What each year costs.", href: "/annual-cost-of-running-a-subsidiary-in-india" },
]

export default function SwitzerlandToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Set Up a Subsidiary in India from Switzerland: Guide for an AG or GmbH"}
        description={"How a Swiss AG or GmbH sets up in India: cantonal apostille, the TEPA trade deal in force since 2025, 10% dividends, 72-month social security cover."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Switzerland to India" }]} />

      <GuideHero
        eyebrow={"Switzerland to India"}
        title={"Set Up a Subsidiary in India from Switzerland: Guide for an AG or GmbH"}
        updated="22 December 2026"
        answer={<>A Swiss AG or GmbH can own 100% of an Indian private limited company in most sectors without prior approval. You certify the commercial register extract and board resolution and have them apostilled by the canton. Setup takes 4 to 6 weeks from complete documents and costs USD 750 to 1,000. Switzerland already has a trade agreement with India in force, since 1 October 2025.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="glance" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Switzerland to India at a glance</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Topic</th><th scope="col" className="border border-gray-300 p-3 text-left">Position for a Swiss parent</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Usual structure</th><td className="border border-gray-300 p-3">AG or GmbH holds an Indian private limited company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Documents</th><td className="border border-gray-300 p-3">Commercial register extract, Statuten, board resolution, passports</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille</th><td className="border border-gray-300 p-3">State chancellery of the canton; Federal Chancellery only for federal papers</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Trade agreement</th><td className="border border-gray-300 p-3">EFTA-India TEPA, in force since 1 October 2025</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend tax in India</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Swiss tax on the dividend</th><td className="border border-gray-300 p-3">Participation relief for qualifying holdings</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Posted staff</th><td className="border border-gray-300 p-3">Agreement since 29 January 2011; up to 72 months</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="tepa" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the trade agreement changes for an investor</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The Trade and Economic Partnership Agreement (TEPA) covers Switzerland, Norway, Iceland and Liechtenstein. It is the first agreement of its kind with an investment goal: the EFTA states aim to raise direct investment in India by USD 50 billion within 10 years.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">What it means for you</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Goods from Switzerland</th><td className="border border-gray-300 p-3">Lower Indian customs duty on many industrial goods, in yearly steps for some. Check the customs code and proof of origin</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Goods from India</th><td className="border border-gray-300 p-3">Swiss industrial tariffs were already zero</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Investment</th><td className="border border-gray-300 p-3">A contact point for EFTA investors. The goal binds governments, not your company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Services and people</th><td className="border border-gray-300 p-3">Clearer conditions for some services and staff transfers</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">What does not change</th><td className="border border-gray-300 p-3">Company law, foreign exchange rules, tax treaty, audit</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Use it this way:</strong> before you decide to make a product in India, compare the falling duty on Swiss-made goods with the cost of an Indian plant. For some machines, a sales and service company in India plus Swiss exports now makes more sense than local assembly.</p>

        <h2 id="documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Documents and the cantonal apostille</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Commercial register extract</strong> (Handelsregisterauszug), certified by the cantonal register. A free online print is not enough.</li>
          <li><strong>Statuten</strong>, the current certified version.</li>
          <li><strong>Board resolution</strong> (Verwaltungsratsbeschluss for an AG, decision of the managing directors for a GmbH), signed before a notary. Check joint signature rules: many Swiss companies have &quot;Kollektivunterschrift zu zweien&quot;, so two people must sign.</li>
          <li><strong>Passports and address proof.</strong> The Swiss residence certificate works well as address proof.</li>
          <li><strong>Translation</strong> from German, French or Italian into English.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Each canton only handles papers from that canton. If your seat is in Zug and a director signs before a notary in Zurich, you deal with two offices. Sign everything in the canton of the seat.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Dividends and the most-favoured-nation story</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Indian tax on dividends paid to a Swiss parent is <strong>10%</strong>. Interest, royalties and technical fees are also 10%.</p>

        <p className="text-gray-600 leading-relaxed mb-4">You may read about 5%. Here is what happened. Swiss companies argued that India&apos;s treaties with other countries brought the rate down through the most-favoured-nation clause. India&apos;s Supreme Court disagreed in October 2023, in a case involving Nestlé. Switzerland then stopped applying the clause on its side from <strong>1 January 2025</strong>. That second step mainly affects Indian companies that receive dividends from Switzerland. For a Swiss parent, the Indian rate stays 10%.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">In Switzerland</h3>

        <p className="text-gray-600 leading-relaxed mb-4">A company with at least 10% of the shares, or shares worth at least CHF 1 million, can claim participation relief (Beteiligungsabzug). Dividends are then nearly free of profit tax. Ask your Swiss adviser about the remaining Indian tax.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Swiss staff: 72 months of cover</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The India-Switzerland agreement allows a posting of up to 72 months, longer than the 60 months in most of India&apos;s agreements. With a certificate of coverage from the compensation office (Ausgleichskasse), the employee stays in AHV and pays no Indian provident fund. Apply before departure.</p>

        <p className="text-gray-600 leading-relaxed mb-4">The employee also needs an employment visa and a yearly salary of at least USD 25,000, which Swiss salaries exceed easily.</p>

        <h2 id="sectors" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sectors and places</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Swiss industry</th><th scope="col" className="border border-gray-300 p-3 text-left">Common first step in India</th><th scope="col" className="border border-gray-300 p-3 text-left">Places to look at</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Machines and tools</th><td className="border border-gray-300 p-3">Sales and service company, then assembly</td><td className="border border-gray-300 p-3">Pune, Bengaluru, Coimbatore</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Pharma and life sciences</th><td className="border border-gray-300 p-3">Development or shared services centre</td><td className="border border-gray-300 p-3">Hyderabad, Mumbai, Ahmedabad</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Watches and consumer brands</th><td className="border border-gray-300 p-3">Import company or single-brand retail</td><td className="border border-gray-300 p-3">Mumbai, Delhi</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Banking, insurance, software</th><td className="border border-gray-300 p-3">Technology centre</td><td className="border border-gray-300 p-3">Pune, Bengaluru, Hyderabad</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Food technology</th><td className="border border-gray-300 p-3">Joint venture or plant</td><td className="border border-gray-300 p-3">Maharashtra, Gujarat</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Medical devices, insurance and drugs have product or sector rules on top of company registration. Tell us the product first.</p>

        <h2 id="ip" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Protecting Swiss know-how</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Keep patents and brands in the Swiss company and license them to India.</li>
          <li>Register the trademark in India before the company name goes public.</li>
          <li>Put an assignment of inventions in every Indian employment contract.</li>
          <li>Limit drawings by role. An Indian plant rarely needs the full set.</li>
          <li>Price the licence at arm&apos;s length, and record why the rate is fair. India tests it yearly.</li>
        </ul>

        <h2 id="data" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Swiss data law and India</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The revised Swiss Data Protection Act applies when your Indian team opens personal data held in Switzerland. India is not on the Federal Council&apos;s list of countries with adequate protection, so use standard contractual clauses with the Swiss changes. If you also serve EU clients, the GDPR applies in parallel. One contract can cover both.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Steps and timing</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Stage</th><th scope="col" className="border border-gray-300 p-3 text-left">Time</th><th scope="col" className="border border-gray-300 p-3 text-left">Who</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Structure, capital, director in India</th><td className="border border-gray-300 p-3">Week 1</td><td className="border border-gray-300 p-3">You and us</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Register extract, notary, canton apostille, translation</th><td className="border border-gray-300 p-3">1 to 2 weeks</td><td className="border border-gray-300 p-3">You</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Name, digital signatures, incorporation</th><td className="border border-gray-300 p-3">7 to 15 working days from a complete file</td><td className="border border-gray-300 p-3">Us</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank account and share capital</th><td className="border border-gray-300 p-3">1 to 4 weeks</td><td className="border border-gray-300 p-3">Bank, us</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link></th><td className="border border-gray-300 p-3">Within 30 days of issuing shares</td><td className="border border-gray-300 p-3">Us</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Setting Up in India from Switzerland?"} description={"Tell us the product, the canton and the plan. We will confirm the route, the papers and the fee in writing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "fema-reporting", "apostille"]} />
        <GuideSources sources={[
          { label: "EFTA: TEPA enters into force", href: "https://www.efta.int/media-resources/news/efta-india-trade-and-economic-partnership-agreement-enters-force-joint" },
          { label: "SECO: free trade agreement with India", href: "https://www.seco.admin.ch/en/free-trade-agreement-india" },
          { label: "Swiss Federal Tax Administration: suspension of the clause (PDF)", href: "https://www.estv.admin.ch/dam/estv/en/dokumente/international/laender/int-laender-indien-suspension-mfn-en.pdf.download.pdf/int-laender-indien-suspension-mfn-en.pdf" },
          { label: "Canton of Zurich: certifications and apostilles", href: "https://www.zh.ch/en/politik-staat/beglaubigungen.html" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Setting Up in India from Switzerland?"} description={"Tell us the product, the canton and the plan. We will confirm the route, the papers and the fee in writing."} />
    </main>
  )
}
