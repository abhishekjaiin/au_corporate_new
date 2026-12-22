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

const PAGE_URL = "https://www.theaucorp.com/france-to-india"

const toc = [
  { id: "glance", label: "France to India at a glance" },
  { id: "documents", label: "Documents from the French company" },
  { id: "apostille", label: "The new French apostille route" },
  { id: "tax", label: "Dividends: the rate today and the rate to come" },
  { id: "vie", label: "Sending a VIE volunteer to India" },
  { id: "staff", label: "Posted employees" },
  { id: "where", label: "Where French companies set up" },
  { id: "trade", label: "The EU trade agreement" },
  { id: "parent", label: "What your French team must follow" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is a Kbis enough?", a: "No. It proves that the company exists and who represents it. You also need the statuts and the decision to invest, all apostilled and translated into English." },
  { q: "What is the dividend tax rate from India to France?", a: "10% today. When the 2026 protocol starts, it becomes 5% for a parent with at least 10% of the capital and 15% for others." },
  { q: "Can a VIE volunteer work in the Indian company?", a: "A VIE can be posted to India with an S-6 visa and work alongside your Indian team. The contract stays with Business France, and the host conditions must be confirmed with it." },
  { q: "Who issues the apostille in France now?", a: "The notaries, since 1 May 2025. The cours d'appel no longer do it." },
  { q: "Do French employees pay into the Indian provident fund?", a: "Not with a French certificate of coverage, for up to 60 months. Without one, contributions are due on full wages." },
  { q: "Can an SASU own the Indian company?", a: "Yes. The Indian company still needs two shareholders, so a nominee holds one share for the SASU." },
]

const relatedCards = [
  { title: "Europe to India", desc: "Other EU countries and GDPR.", href: "/europe-to-india" },
  { title: "Manufacturing in India", desc: "For a plant or assembly line.", href: "/manufacturing-company-setup-in-india" },
  { title: "Documents checklist", desc: "Printable list for your team.", href: "/documents-required-to-register-subsidiary-in-india" },
  { title: "Annual running cost", desc: "What each year costs after setup.", href: "/annual-cost-of-running-a-subsidiary-in-india" },
]

export default function FranceToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Set Up a Subsidiary in India from France: Guide for an SAS or SARL"}
        description={"How a French SAS or SARL sets up a company in India: Kbis, apostille by notaries, dividend tax now and after the 2026 protocol, VIE and social security."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "France to India" }]} />

      <GuideHero
        eyebrow={"France to India"}
        title={"Set Up a Subsidiary in India from France: Guide for an SAS or SARL"}
        updated="22 December 2026"
        answer={<>A French SAS or SARL can own 100% of an Indian private limited company in most sectors without prior approval. You need a recent Kbis extract, the statuts and a decision of the président or gérant, apostilled by the French notaries, who took over this task on 1 May 2025. Setup takes 4 to 6 weeks from complete documents and costs USD 750 to 1,000.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="glance" className="text-2xl font-bold text-gray-900 mt-12 mb-4">France to India at a glance</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Topic</th><th scope="col" className="border border-gray-300 p-3 text-left">Position for a French parent</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Usual structure</th><td className="border border-gray-300 p-3">SAS or SARL holds an Indian private limited company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Documents</th><td className="border border-gray-300 p-3">Kbis, statuts, decision of the président, gérant or associés, passports</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille</th><td className="border border-gray-300 p-3">French notaries&apos; regional centres since 1 May 2025, no longer the cour d&apos;appel</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend tax in India today</th><td className="border border-gray-300 p-3">10% under the treaty</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">After the 2026 protocol starts</th><td className="border border-gray-300 p-3">5% from a 10% holding, otherwise 15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">French tax on the dividend</th><td className="border border-gray-300 p-3">Parent company regime can exempt 95%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Social security for posted staff</th><td className="border border-gray-300 p-3">Agreement in effect since 1 July 2011; up to 60 months</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Year end</th><td className="border border-gray-300 p-3">Often 31 December in France; 31 March in India</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Documents from the French company</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Extrait Kbis.</strong> Use one issued within the last three months. It proves that the company exists and who represents it, but not what the articles say.</li>
          <li><strong>Statuts à jour.</strong> The current version, certified by the legal representative.</li>
          <li><strong>The decision to invest.</strong> In an SAS, look in the statuts: the président may decide alone, or the associés may have to vote. In an SARL, check limits on the gérant&apos;s powers.</li>
          <li><strong>Passports and address proof</strong> (justificatif de domicile) for the directors.</li>
          <li><strong>Beneficial owners.</strong> The French register uses 25%. Indian banks ask about everyone above <Link href="/bank-account-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">10%</Link>.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Use a sworn translator (traducteur assermenté) for the French papers.</p>

        <h2 id="apostille" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The new French apostille route</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many guides still send you to the cour d&apos;appel. That is out of date.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Since <strong>1 May 2025</strong> apostilles are issued by the notaries, through 15 regional councils and chambers, with an online platform.</li>
          <li>Since <strong>1 September 2025</strong> the notaries also handle legalisation, which the foreign ministry used to do. You do not need legalisation for India, because both countries are in the Apostille Convention.</li>
          <li>Private papers such as a board decision must first be signed before a notary. The apostille then certifies the notary.</li>
          <li>For a Kbis, ask the apostille centre which form it accepts before you order.</li>
        </ul>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Dividends: the rate today and the rate to come</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Today</th><th scope="col" className="border border-gray-300 p-3 text-left">After the protocol starts</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Parent with 10% or more of the Indian company</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">5%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Other shareholders</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">15%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Most-favoured-nation clause</th><td className="border border-gray-300 p-3">In the treaty</td><td className="border border-gray-300 p-3">Removed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Gain on Indian shares</th><td className="border border-gray-300 p-3">India taxes from a 10% holding</td><td className="border border-gray-300 p-3">India can tax without that limit</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The protocol was signed in February 2026. The French parliament dealt with it in late 2026, but <strong>it is not in force</strong>. It starts after both countries exchange their approvals. For tax withheld in India, it is then expected to apply from the following 1 April. Until that date, use 10%.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>What to do now.</strong> If a large dividend can wait, compare 10% today with 5% later. If you plan to sell a holding below 10%, look at the timing the other way round.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">In France</h3>

        <p className="text-gray-600 leading-relaxed mb-4">Under the parent company regime (régime mère-fille), a French company with at least 5% held for two years can exempt the dividend, except for a 5% share that stays taxable. Because it is largely exempt, the Indian tax is mostly a final cost.</p>

        <h2 id="vie" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sending a VIE volunteer to India</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The VIE programme works in India, run by Business France. The volunteer is not your employee and not an employee of the Indian company: the contract is with Business France. India issues a special student visa (S-6) for 12 months, renewable for 12 more. The number each year is limited, so apply early.</p>

        <p className="text-gray-600 leading-relaxed mb-4">A VIE can work with your Indian subsidiary&apos;s team. Do not let the volunteer sign contracts for the French company, and check the host conditions with Business France before the posting.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Posted employees</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A salarié détaché can stay in the French system for up to 60 months with a certificate of coverage. Show it to the Indian company before the first payroll. Otherwise Indian provident fund is due on full wages. The employee also needs an employment visa and a yearly salary of at least USD 25,000.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Expect differences that surprise French managers: Indian notice periods are set by contract, there is no 35-hour week, and there is no comité social et économique.</p>

        <h2 id="where" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where French companies set up</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">Known for</th><th scope="col" className="border border-gray-300 p-3 text-left">Typical French project</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Pune and Chakan</th><td className="border border-gray-300 p-3">Cars, machinery</td><td className="border border-gray-300 p-3">Component plant, engineering office</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Chennai and Sriperumbudur</th><td className="border border-gray-300 p-3">Cars, electronics, glass</td><td className="border border-gray-300 p-3">Manufacturing with port access</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bengaluru</th><td className="border border-gray-300 p-3">Aerospace, software</td><td className="border border-gray-300 p-3">Engineering centre</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hyderabad</th><td className="border border-gray-300 p-3">Aerospace, pharma, software</td><td className="border border-gray-300 p-3">Shared services, engineering</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Mumbai</th><td className="border border-gray-300 p-3">Finance, luxury, headquarters</td><td className="border border-gray-300 p-3">Sales and brand office</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Delhi and Gurugram</th><td className="border border-gray-300 p-3">Government, energy, consumer</td><td className="border border-gray-300 p-3">Head office for India</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Retail of a single brand is open to foreign owners, with local sourcing rules above 51%. Defence has its own limits. We check your sector before incorporation.</p>

        <h2 id="trade" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The EU trade agreement</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The India-EU free trade agreement was signed on 16 December 2026. It is not in force yet: the European Parliament and India still have to approve it. Until then, today&apos;s customs duties apply. It will not change how you form, fund or tax an Indian company.</p>

        <h2 id="parent" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What your French team must follow</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Transfer pricing.</strong> Management fees and brand royalties must be backed by a contract and proof. India asks for a yearly report, Form 48.</li>
          <li><strong>Accounts.</strong> The Indian year ends on 31 March. Plan a set of accounts at 31 December for the French consolidation.</li>
          <li><strong>Sapin II.</strong> If your group is covered, extend the anti-corruption programme and the whistleblowing line to India.</li>
          <li><strong>RGPD.</strong> Access from India to personal data in France needs standard contractual clauses and a transfer assessment.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Setting Up in India from France?"} description={"Tell us about the French company and the project. We will confirm the papers, the dividend position and the fee in writing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "fema-reporting", "apostille", "kyc"]} />
        <GuideSources sources={[
          { label: "Notaires de France: apostille and legalisation", href: "https://www.notaires.fr/fr/actualites/apostille-et-legalisation" },
          { label: "KPMG: India-France treaty protocol", href: "https://www.in.kpmg.com/taxflashnews/KPMG-Flash-News-India-France-Treaty-Protocol.pdf" },
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Setting Up in India from France?"} description={"Tell us about the French company and the project. We will confirm the papers, the dividend position and the fee in writing."} />
    </main>
  )
}
