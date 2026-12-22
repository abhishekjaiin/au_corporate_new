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

const PAGE_URL = "https://www.theaucorp.com/netherlands-to-india"

const toc = [
  { id: "glance", label: "Netherlands to India at a glance" },
  { id: "documents", label: "Documents from the BV" },
  { id: "tax", label: "Tax on money coming back to the BV" },
  { id: "exit", label: "Selling the shares later" },
  { id: "holding", label: "If your BV is a holding company for a wider group" },
  { id: "staff", label: "Dutch staff in India" },
  { id: "data", label: "GDPR and Indian teams" },
  { id: "sectors", label: "What Dutch companies build in India" },
  { id: "trade", label: "The EU trade agreement" },
  { id: "steps", label: "Your first 6 weeks" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Does the Dutch court apostille take long?", a: "It is usually one of the quicker steps, since any district court can issue it. Check the opening hours and appointment rules of the court you choose, and allow time for the notary and translation." },
  { q: "Does the 5% dividend rate still apply?", a: "No. India's Supreme Court ruled in October 2023 that a most-favoured-nation clause needs an Indian notification. The working rate is 10%." },
  { q: "Do Dutch staff pay Indian provident fund?", a: "Not if they hold a certificate of coverage from the SVB and the posting is within 60 months. Without the certificate they pay on full wages." },
  { q: "Can a BV with one shareholder set up in India?", a: "Yes. The Indian company still needs two shareholders, so a nominee holds one share for the BV." },
  { q: "Is a Dutch UBO register extract enough for the Indian bank?", a: "Often not. The Dutch register lists owners above 25%, while Indian banks identify owners above 10%." },
  { q: "Do we need Dutch and Indian transfer pricing files?", a: "India requires a report on every dealing between the two companies, Form 48, whatever the amount. Dutch rules depend on group size. Use the same facts in both." },
]

const relatedCards = [
  { title: "Europe to India", desc: "Other EU countries, trade deal and GDPR.", href: "/europe-to-india" },
  { title: "Setup cost", desc: "What USD 750 to 1,000 includes.", href: "/cost-of-setting-up-a-subsidiary-in-india" },
  { title: "Bank account", desc: "The 10% owner rule explained.", href: "/bank-account-for-indian-subsidiary" },
  { title: "Documents checklist", desc: "Printable list for your team.", href: "/documents-required-to-register-subsidiary-in-india" },
]

export default function NetherlandsToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Set Up a Subsidiary in India from the Netherlands: Guide for a Dutch BV"}
        description={"How a Dutch BV sets up an Indian subsidiary: KVK extract and court apostille, 10% dividend rate, participation exemption, social security and cost."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Netherlands to India" }]} />

      <GuideHero
        eyebrow={"Netherlands to India"}
        title={"Set Up a Subsidiary in India from the Netherlands: Guide for a Dutch BV"}
        updated="22 December 2026"
        answer={<>A Dutch BV can own 100% of an Indian private limited company in most sectors with no prior approval. You apostille the KVK extract, the articles and a board resolution at a Dutch district court. Setup takes 4 to 6 weeks after that and costs USD 750 to 1,000. Indian dividends to the BV are taxed at 10% in India and are usually exempt in the Netherlands.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="glance" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Netherlands to India at a glance</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Topic</th><th scope="col" className="border border-gray-300 p-3 text-left">Position for a Dutch parent</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Usual structure</th><td className="border border-gray-300 p-3">Dutch BV holds an Indian private limited company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Approval</th><td className="border border-gray-300 p-3">None in most sectors. Check owners from countries that share a land border with India</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Documents</th><td className="border border-gray-300 p-3">KVK extract, articles (statuten), board resolution, directors&apos; passports</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille</th><td className="border border-gray-300 p-3">Any Dutch district court (rechtbank); issued on paper</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend tax in India</th><td className="border border-gray-300 p-3">10% under the treaty</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dutch tax on that dividend</th><td className="border border-gray-300 p-3">Usually exempt: participation exemption from a 5% holding</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Social security for posted staff</th><td className="border border-gray-300 p-3">Agreement in effect since 1 December 2011; up to 60 months</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Year end</th><td className="border border-gray-300 p-3">Dutch company often 31 December; Indian company 31 March</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Documents from the BV</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>KVK extract (uittreksel).</strong> Order a recent one from the Business Register. KVK sells a paper extract and a digitally certified one. For the apostille you need a signature the court can check, so ask the court which version it accepts.</li>
          <li><strong>Articles of association (statuten).</strong> The latest notarial version, with a sworn English translation.</li>
          <li><strong>Board resolution (bestuursbesluit).</strong> If the articles require shareholder approval for a new participation, add that resolution too. Many Dutch articles do.</li>
          <li><strong>Passports and address proof</strong> of the directors who will act in India.</li>
          <li><strong>UBO information.</strong> The Dutch register uses more than 25%. Indian banks ask about everyone above <Link href="/bank-account-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">10%</Link>, so your UBO extract alone may not be enough.</li>
        </ol>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">The Dutch apostille</h3>

        <p className="text-gray-600 leading-relaxed mb-4">Civil-law notaries certify copies and signatures. The apostille then comes from a district court, and you can use any court, wherever the paper was made. The Netherlands issues it on paper only, so plan for a courier to India. Ask your notary to handle the court step in the same visit.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax on money coming back to the BV</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment from India</th><th scope="col" className="border border-gray-300 p-3 text-left">Treaty rate</th><th scope="col" className="border border-gray-300 p-3 text-left">What to check</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">Certificate of residence and Form 41 before payment</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">Loan must follow the RBI&apos;s borrowing rules</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">Licence and arm&apos;s length price</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical service fee</th><td className="border border-gray-300 p-3">10%, only where know-how is made available</td><td className="border border-gray-300 p-3">Many support services fall outside</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Does the 5% dividend rate still apply?</h3>

        <p className="text-gray-600 leading-relaxed mb-4">No. For some years Dutch companies claimed 5% through the treaty&apos;s most-favoured-nation clause. In October 2023 India&apos;s Supreme Court ruled that such a clause works only after India issues a notification. Without one for this rate, use 10%. If your group received dividends at 5% before, ask for a review of those years.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">In the Netherlands</h3>

        <p className="text-gray-600 leading-relaxed mb-4">The participation exemption usually covers dividends and gains when the BV holds at least 5% and the Indian company is not a low-taxed passive investment. An operating company taxed at about 25% in India normally passes. Because the dividend is exempt, the 10% Indian tax cannot be credited. It is a real cost, so include it in your model.</p>

        <h2 id="exit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Selling the shares later</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The treaty treats Dutch sellers better than many others. India&apos;s right to tax a gain on shares depends on who buys them, how large your holding is and whether the company&apos;s value comes mainly from property. A sale to a buyer outside India is usually taxed only in the Netherlands, unless the company is rich in property. This is one reason groups hold India through a BV, but the principal purpose test can remove the benefit where the BV has no real role. Keep board decisions, people and records in the Netherlands.</p>

        <h2 id="holding" className="text-2xl font-bold text-gray-900 mt-12 mb-4">If your BV is a holding company for a wider group</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A holding BV faces three questions in India:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>The bank:</strong> who are the people above 10%?</li>
          <li><strong>The tax office:</strong> does the BV decide for itself, or only pass money on?</li>
          <li><strong>The RBI rules:</strong> does any owner come from a country that shares a land border with India? A Dutch BV does not remove <Link href="/press-note-3-approval-india" className="text-blue-800 font-semibold hover:underline">Press Note 3</Link>.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Prepare one file with the group chart, board minutes and the business reason for holding India through the Netherlands.</p>

        <p className="text-gray-600 leading-relaxed mb-4">One older argument for a Dutch holding company has gone. India ended its investment protection treaty with the Netherlands, and only investments made before that keep cover for a limited time. New investments rely on Indian law.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Dutch staff in India</h2>
        <p className="text-gray-600 leading-relaxed mb-4">With a certificate of coverage from the Dutch social insurance bank (SVB), staff posted by the BV stay in the Dutch system for up to 60 months and pay no Indian provident fund. Without it, a foreign employee pays Indian provident fund on full wages, with no upper limit. Apply before the first Indian salary.</p>

        <p className="text-gray-600 leading-relaxed mb-4">They also need an employment visa, with a yearly salary of at least USD 25,000. The Dutch 30% ruling concerns work in the Netherlands and does not reduce Indian tax.</p>

        <h2 id="data" className="text-2xl font-bold text-gray-900 mt-12 mb-4">GDPR and Indian teams</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Access by your Indian team to personal data held in the Netherlands is a transfer outside the EU. India has no EU adequacy decision, so sign standard contractual clauses and keep a transfer assessment. If you have a works council, check whether outsourcing or a new monitoring tool needs its advice or consent.</p>

        <h2 id="sectors" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What Dutch companies build in India</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Typical projects are engineering and software teams, seed and dairy technology, water treatment, logistics, and medical equipment. Software teams often look at Bengaluru, Pune and Hyderabad. Agri and food companies often choose Maharashtra, Gujarat or Karnataka. If you plan a plant, read <Link href="/manufacturing-company-setup-in-india" className="text-blue-800 font-semibold hover:underline">manufacturing setup</Link>.</p>

        <h2 id="trade" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The EU trade agreement</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The India-EU free trade agreement was signed on 16 December 2026. It is not in force yet: the European Parliament and India still have to approve it. Until then, today&apos;s customs duties apply. It will not change how you form, fund or tax an Indian company.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Your first 6 weeks</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">When</th><th scope="col" className="border border-gray-300 p-3 text-left">In the Netherlands</th><th scope="col" className="border border-gray-300 p-3 text-left">In India</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Week 1</th><td className="border border-gray-300 p-3">Board resolution, KVK extract</td><td className="border border-gray-300 p-3">Name options, structure and director settled</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Week 2</th><td className="border border-gray-300 p-3">Notary, court apostille, sworn translation</td><td className="border border-gray-300 p-3">Digital signatures, name reserved</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Weeks 3 to 4</th><td className="border border-gray-300 p-3">Courier originals</td><td className="border border-gray-300 p-3">Incorporation, PAN and TAN</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Weeks 4 to 6</th><td className="border border-gray-300 p-3">Send share capital in euros</td><td className="border border-gray-300 p-3">Bank account opened, shares issued</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Within 30 days of issue</th><td className="border border-gray-300 p-3">File the share certificate in the BV&apos;s records</td><td className="border border-gray-300 p-3"><Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> filed</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Setting Up in India from the Netherlands?"} description={"Tell us about the BV, its owners and your plan. We will confirm the route, the papers and the fee in writing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "fema-reporting", "apostille", "kyc"]} />
        <GuideSources sources={[
          { label: "KVK: legalising a Business Register extract", href: "https://www.kvk.nl/en/international/legalisation-authenticates-a-signature-and-is-sometimes-mandatory/" },
          { label: "Rechtspraak: apostille and legalisation", href: "https://rechtspraak.nl/zelf-regelen/apostille-legalisatie" },
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Setting Up in India from the Netherlands?"} description={"Tell us about the BV, its owners and your plan. We will confirm the route, the papers and the fee in writing."} />
    </main>
  )
}
