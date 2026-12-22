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

const PAGE_URL = "https://www.theaucorp.com/canada-to-india"

const toc = [
  { id: "glance", label: "Canada to India at a glance" },
  { id: "documents", label: "Federal or provincial: which papers" },
  { id: "apostille", label: "Which office issues your apostille" },
  { id: "tax", label: "Tax between India and Canada" },
  { id: "cra", label: "What the CRA needs each year" },
  { id: "staff", label: "Canadian staff in India and the pension plans" },
  { id: "nri", label: "Founders of Indian origin in Canada" },
  { id: "cepa", label: "The India-Canada trade agreement" },
  { id: "time", label: "Working across a 9.5 to 13.5 hour gap" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Does Canada use the apostille?", a: "Yes, since 11 January 2024. Papers from Alberta, British Columbia, Ontario, Quebec and Saskatchewan go to the province; others go to Global Affairs Canada." },
  { q: "Is there a trade agreement between India and Canada?", a: "Not in force. The two countries announced the end of negotiations in December 2026 and plan to sign in 2027." },
  { q: "What does the CRA need each year?", a: "Form T1134 for the Indian subsidiary, within 10 months of the Canadian year end, and Form T106 for larger dealings between the two companies." },
  { q: "What is the dividend tax rate from India to Canada?", a: "15% where the Canadian company holds at least 10% of the Indian company, and 25% in other cases under the treaty." },
  { q: "Do Canadian employees pay into the Indian provident fund?", a: "Not with a certificate of coverage under the 2015 agreement, for up to 60 months. Quebec Pension Plan members need a separate check." },
  { q: "Can a sole proprietor in Canada own an Indian company?", a: "Yes, as an individual shareholder. The limits on liability come from the Indian company. Personal tax in Canada then applies to dividends." },
]

const relatedCards = [
  { title: "Register a subsidiary", desc: "Service, documents and fee.", href: "/india-subsidiary-registration" },
  { title: "For NRI founders", desc: "Investing personally from Canada.", href: "/company-registration-in-india-for-nri" },
  { title: "Hire without a company", desc: "Start with two or three people.", href: "/hire-employees-in-india-without-a-company" },
  { title: "Taxes in India", desc: "Rates and due dates.", href: "/taxes-for-indian-subsidiary" },
]

export default function CanadaToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Set Up a Subsidiary in India from Canada: Guide for Canadian Companies"}
        description={"How a Canadian corporation sets up in India: apostille since 2024, 15% treaty dividends, CPP coverage, Form T1134, CEPA status and NRI founders."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Canada to India" }]} />

      <GuideHero
        eyebrow={"Canada to India"}
        title={"Set Up a Subsidiary in India from Canada: Guide for Canadian Companies"}
        updated="22 December 2026"
        answer={<>A federal or provincial Canadian corporation can own 100% of an Indian private limited company in most sectors without prior approval. Canada joined the Apostille Convention on 11 January 2024, so papers no longer go through the Indian consulate. Setup takes 4 to 6 weeks from complete documents and costs USD 750 to 1,000. Dividends to a parent holding 10% or more are taxed at 15% in India.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="glance" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Canada to India at a glance</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Topic</th><th scope="col" className="border border-gray-300 p-3 text-left">Position for a Canadian parent</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Usual structure</th><td className="border border-gray-300 p-3">Canadian corporation holds an Indian private limited company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Documents</th><td className="border border-gray-300 p-3">Certificate of incorporation, certificate of status or compliance, articles, directors&apos; resolution</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille</th><td className="border border-gray-300 p-3">Province or Global Affairs Canada, depending on the paper</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend tax in India</th><td className="border border-gray-300 p-3">15% from a 10% holding, otherwise 25%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Canadian tax on the dividend</th><td className="border border-gray-300 p-3">Often none for a corporation, if paid from exempt surplus</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Social security for posted staff</th><td className="border border-gray-300 p-3">Agreement since 1 August 2015; up to 60 months. Quebec has its own</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Trade agreement</th><td className="border border-gray-300 p-3">Talks concluded in December 2026; not signed, not in force</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">CRA form</th><td className="border border-gray-300 p-3">T1134 for the foreign affiliate</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Federal or provincial: which papers</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Parent</th><th scope="col" className="border border-gray-300 p-3 text-left">Proof it is in good standing</th><th scope="col" className="border border-gray-300 p-3 text-left">Issued by</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Federal corporation (CBCA)</th><td className="border border-gray-300 p-3">Certificate of compliance</td><td className="border border-gray-300 p-3">Corporations Canada</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ontario</th><td className="border border-gray-300 p-3">Certificate of status</td><td className="border border-gray-300 p-3">Ontario Business Registry</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">British Columbia</th><td className="border border-gray-300 p-3">Certificate of good standing</td><td className="border border-gray-300 p-3">BC Registries</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Alberta</th><td className="border border-gray-300 p-3">Certificate of status</td><td className="border border-gray-300 p-3">Registry agent</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Quebec</th><td className="border border-gray-300 p-3">Attestation certificate; French papers need translation</td><td className="border border-gray-300 p-3">Registraire des entreprises</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Add the articles, the bylaws if they limit the directors&apos; powers, and a directors&apos; resolution. An unlimited liability company or limited partnership can also invest, but the bank will ask more about who controls it.</p>

        <h2 id="apostille" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Which office issues your apostille</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Until January 2024 Canadian papers were authenticated and then legalised by the Indian high commission or consulate. That chain has ended.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Alberta, British Columbia, Ontario, Quebec and Saskatchewan</strong> have their own authorities for papers issued or notarised there.</li>
          <li><strong>Global Affairs Canada</strong> handles federal papers and those from all other provinces and the territories.</li>
          <li>British Columbia and Quebec limit what they accept to papers from their own province.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">If directors live in different provinces, have everyone sign before notaries in one province. One batch, one office. Processing times change, so check the office&apos;s page before you book.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax between India and Canada</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment from India</th><th scope="col" className="border border-gray-300 p-3 text-left">Treaty limit</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend, parent holds 10% or more</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">Certificate of residence and Form 41 needed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend, smaller holding</th><td className="border border-gray-300 p-3">25%</td><td className="border border-gray-300 p-3">Indian domestic rate may be lower; use the lower one</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">RBI borrowing rules apply</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty and included services</th><td className="border border-gray-300 p-3">10% to 20%</td><td className="border border-gray-300 p-3">Depends on the type of payment</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Gain on shares</th><td className="border border-gray-300 p-3">No limit in the treaty</td><td className="border border-gray-300 p-3">India taxes unlisted shares held over 24 months at 12.5% plus surcharge and cess</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Exempt surplus: why many parents pay no more tax in Canada</h3>

        <p className="text-gray-600 leading-relaxed mb-4">India has a tax treaty with Canada. When an Indian subsidiary earns active business income, that profit normally goes into &quot;exempt surplus&quot;. A Canadian corporation can then deduct the dividend in full. The 15% withheld in India is not credited, so it becomes the final cost. Passive income, or an Indian company managed from Canada, changes the answer. Ask your Canadian adviser to track surplus from year one, because rebuilding it later is slow.</p>

        <h2 id="cra" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the CRA needs each year</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Form T1134</strong> for each foreign affiliate, within 10 months of the Canadian year end. Some older guides still say 15 months.</li>
          <li><strong>Form T106</strong> for dealings with non-arm&apos;s length non-residents above the CRA&apos;s reporting limit.</li>
          <li><strong>Form T1135</strong> covers other foreign property. Shares in a foreign affiliate are reported on T1134 instead.</li>
          <li><strong>Contemporaneous transfer pricing file</strong>, consistent with India&apos;s Form 48 report.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">The Indian year ends on 31 March. If the Canadian year ends on 31 December, the T1134 is due by 31 October, soon after the Indian audit. Give your auditor in India that date.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Canadian staff in India and the pension plans</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Under the social security agreement a Canadian employee posted for up to 60 months can stay in the <strong>Canada Pension Plan</strong> and skip Indian provident fund. The employer applies to the CRA on Form CPT169 for the certificate.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Quebec is different.</strong> Staff who pay into the Quebec Pension Plan are outside the federal agreement. India signed a separate arrangement with Quebec, so ask Retraite Québec for the current form and period before posting anyone from Montreal.</p>

        <h2 id="nri" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Founders of Indian origin in Canada</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many Canadian founders are Indian citizens or OCI cardholders. You have two ways to hold the Indian company:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Through the Canadian corporation</th><th scope="col" className="border border-gray-300 p-3 text-left">Personally</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian rules</th><td className="border border-gray-300 p-3">Foreign direct investment</td><td className="border border-gray-300 p-3">NRI or OCI investment, with or without the right to send money back</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Canadian tax on Indian profit</th><td className="border border-gray-300 p-3">Exempt surplus may apply</td><td className="border border-gray-300 p-3">Dividends taxed at your personal rate, with a credit for Indian tax</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">CRA form</th><td className="border border-gray-300 p-3">T1134</td><td className="border border-gray-300 p-3">T1134 or T1135, depending on the holding</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Best when</th><td className="border border-gray-300 p-3">The business is one group</td><td className="border border-gray-300 p-3">You plan to move back to India</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Aadhaar and PAN from earlier years stay valid, but your address and status must be updated. See <Link href="/company-registration-in-india-for-nri" className="text-blue-800 font-semibold hover:underline">company registration for NRIs</Link>.</p>

        <h2 id="cepa" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The India-Canada trade agreement</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Canada and India announced the conclusion of talks on a Comprehensive Economic Partnership Agreement in mid-December 2026. Both plan to sign it in 2027. <strong>Nothing changes until it is signed, approved and in force.</strong> Do not price contracts on lower tariffs yet. The agreement will not change who may own an Indian company or how it is taxed.</p>

        <h2 id="time" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Working across a 9.5 to 13.5 hour gap</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Toronto is 9.5 or 10.5 hours behind India, and Vancouver 12.5 or 13.5. Three habits help:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Hold calls at 8 am Toronto time, which is early evening in India.</li>
          <li>Put two people in Canada on bank approvals, so nothing waits for a night.</li>
          <li>Use the gap: papers sent at your close of business can be filed before you wake up.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Setting Up in India from Canada?"} description={"Tell us the province, the owners and your plan. We will confirm the papers, the route and the fee in writing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "fema-reporting", "apostille"]} />
        <GuideSources sources={[
          { label: "Global Affairs Canada: document authentication", href: "https://international.canada.ca/en/global-affairs/services/document-authentication/glossary" },
          { label: "Canada-India social security agreement", href: "https://www.canada.ca/en/news/archive/2015/07/agreement-social-security-between-canada-republic-india-comes-into-force-august-1-2015.html" },
          { label: "Government of India: India-Canada CEPA, December 2026 (PDF)", href: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/dec/doc_10743_20261213_20412301.pdf" },
          { label: "PwC Canada: 2026 filing deadlines", href: "https://www.pwc.com/ca/en/services/tax/publications/tax-insights/annual-tax-filing-remittance-2026.html" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Setting Up in India from Canada?"} description={"Tell us the province, the owners and your plan. We will confirm the papers, the route and the fee in writing."} />
    </main>
  )
}
