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

const PAGE_URL = "https://www.theaucorp.com/south-korea-to-india"

const toc = [
  { id: "glance", label: "South Korea to India at a glance" },
  { id: "korea-report", label: "First step in Korea: the overseas investment report" },
  { id: "documents", label: "Documents from the Korean company" },
  { id: "tax", label: "Tax on money going to Korea" },
  { id: "cepa", label: "CEPA: what it does for your parts and machines" },
  { id: "clusters", label: "Where Korean companies are" },
  { id: "staff", label: "Korean staff in India" },
  { id: "calendar", label: "Two calendars" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What must be reported to the Korean bank?", a: "The investment itself before the money is sent, proof of the shares received, later changes such as new capital or loans, and yearly reports depending on size. Your designated foreign exchange bank confirms the dates." },
  { q: "Do Korean staff pay Indian provident fund?", a: "Not with a certificate of coverage from the National Pension Service, for up to 60 months. Without it, contributions are due on full wages." },
  { q: "Does CEPA cover auto parts?", a: "Some of them. It depends on the customs code and on meeting the rules of origin. Check each part before you fix prices." },
  { q: "Can we use Korean documents without translation?", a: "No. The Registrar and the bank need English. Notarise the translation with the original before the apostille." },
  { q: "Can the Korean parent lend to the Indian company?", a: "Yes, under the RBI's external borrowing rules, with a loan registration number first. The loan is also reported to your bank in Korea." },
  { q: "What is the dividend tax rate from India to Korea?", a: "15% under the revised treaty, with a residence certificate and Form 41." },
]

const relatedCards = [
  { title: "Manufacturing setup", desc: "Land, approvals and incentives.", href: "/manufacturing-company-setup-in-india" },
  { title: "Joint venture company", desc: "With an Indian supplier or customer.", href: "/joint-venture-company-in-india" },
  { title: "Share capital", desc: "Amount, dates and papers.", href: "/share-capital-for-indian-subsidiary" },
  { title: "Documents checklist", desc: "Printable list.", href: "/documents-required-to-register-subsidiary-in-india" },
]

export default function SouthKoreaToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Set Up a Subsidiary in India from South Korea: Guide for Korean Companies"}
        description={"How a Korean company sets up in India: overseas investment report to your bank, documents and apostille, CEPA, 15% dividends, expat staff and clusters."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "South Korea to India" }]} />

      <GuideHero
        eyebrow={"South Korea to India"}
        title={"Set Up a Subsidiary in India from South Korea: Guide for Korean Companies"}
        updated="22 December 2026"
        answer={<>A Korean company can own 100% of an Indian private limited company in most sectors, including most manufacturing, without approval in India. In Korea you must report the investment to your foreign exchange bank before you send any money, even a small sum. Setup in India takes 4 to 6 weeks from apostilled documents and costs USD 750 to 1,000. Dividends to Korea are taxed at 15% in India.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="glance" className="text-2xl font-bold text-gray-900 mt-12 mb-4">South Korea to India at a glance</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Topic</th><th scope="col" className="border border-gray-300 p-3 text-left">Position for a Korean parent</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Usual structure</th><td className="border border-gray-300 p-3">Chusik hoesa (주식회사) holds an Indian private limited company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Report in Korea</th><td className="border border-gray-300 p-3">Overseas direct investment report to a foreign exchange bank, before remitting</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Documents</th><td className="border border-gray-300 p-3">Corporate register, business registration, articles, board minutes, all with English translation</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille</th><td className="border border-gray-300 p-3">Yes; both countries are in the Convention</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend tax in India</th><td className="border border-gray-300 p-3">15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest, royalty and technical fees</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Trade agreement</th><td className="border border-gray-300 p-3">CEPA in force since 2010; upgrade talks continue</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Posted staff</th><td className="border border-gray-300 p-3">Agreement since 1 November 2011; up to 60 months</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="korea-report" className="text-2xl font-bold text-gray-900 mt-12 mb-4">First step in Korea: the overseas investment report</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Korean foreign exchange law treats a shareholding in an Indian company as overseas direct investment (해외직접투자). The order matters:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Report first.</strong> File with your designated foreign exchange bank before the money leaves Korea. There is no small-amount exception for a new investment.</li>
          <li><strong>Send the money</strong> through the same bank, from the account of the company that filed.</li>
          <li><strong>Give the bank proof</strong> that the shares were issued. India&apos;s share certificate and FC-GPR approval serve this purpose.</li>
          <li><strong>Report changes.</strong> More capital, a loan to the subsidiary, profit turned into shares, a sale or a closure each need a report.</li>
          <li><strong>File yearly follow-up reports</strong>, depending on the size of the investment.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Korean authorities check these reports and fine late ones. Ask your bank for its current list of dates, and give it the Indian company&apos;s year end of 31 March.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Watch the match.</strong> The amount and the shareholder in the Korean report must be the same as in India&apos;s <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link>. A change in India without a change in Korea creates a problem in both countries.</p>

        <h2 id="documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Documents from the Korean company</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Korean document</th><th scope="col" className="border border-gray-300 p-3 text-left">English name</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">법인등기사항전부증명서</th><td className="border border-gray-300 p-3">Corporate register certificate</td><td className="border border-gray-300 p-3">Recent copy</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">사업자등록증</th><td className="border border-gray-300 p-3">Business registration certificate</td><td className="border border-gray-300 p-3">English version from the tax office</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">정관</th><td className="border border-gray-300 p-3">Articles of incorporation</td><td className="border border-gray-300 p-3">Current version</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">이사회 의사록</th><td className="border border-gray-300 p-3">Board minutes approving the investment</td><td className="border border-gray-300 p-3">Signed before a notary</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">여권</th><td className="border border-gray-300 p-3">Passports of directors</td><td className="border border-gray-300 p-3">Name spelling must match every form</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Notarise the English translation together with the Korean paper, then get the apostille. The office depends on whether the paper is public or notarised.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Names cause the most trouble.</strong> Lee, Yi and Rhee can be the same person. Use the passport spelling in every paper, with the family name in the same place each time. India&apos;s forms ask for a father&apos;s name as well.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax on money going to Korea</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment from India</th><th scope="col" className="border border-gray-300 p-3 text-left">Treaty rate</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3">15%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical service fee</th><td className="border border-gray-300 p-3">10%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">These come from the revised treaty, applied in India from 1 April 2017. Under it India can also tax gains on shares in an Indian company, from a 5% holding. Before the first payment, the Korean company needs a residence certificate and Form 41 on the Indian tax portal.</p>

        <p className="text-gray-600 leading-relaxed mb-4">For most Korean manufacturers the key item is not the dividend but the <strong>royalty and technical fee</strong> to the head office. Indian tax officers often question these. Keep the licence, proof of the know-how used and a price study. See <Link href="/taxes-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">taxes an Indian subsidiary pays</Link>.</p>

        <h2 id="cepa" className="text-2xl font-bold text-gray-900 mt-12 mb-4">CEPA: what it does for your parts and machines</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The India-Korea Comprehensive Economic Partnership Agreement has been in force since January 2010. It lowers or removes customs duty on many goods, but only if the goods meet its rules of origin.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Check the customs code of each part. Some auto parts have a lower rate and others are left out.</li>
          <li>Get the certificate of origin before shipment.</li>
          <li>Indian customs can ask the importer for proof of how the origin was worked out. The Indian company must hold that file, not only the supplier in Korea.</li>
          <li>Parts made in China or Vietnam and shipped from Korea may not qualify.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Talks to upgrade the agreement continue, with a target of early 2027. Plan with today&apos;s rates.</p>

        <h2 id="clusters" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where Korean companies are</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">State</th><th scope="col" className="border border-gray-300 p-3 text-left">Korean industry nearby</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sriperumbudur and Oragadam, near Chennai</th><td className="border border-gray-300 p-3">Tamil Nadu</td><td className="border border-gray-300 p-3">Cars, car parts, electronics</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Anantapur (Penukonda)</th><td className="border border-gray-300 p-3">Andhra Pradesh</td><td className="border border-gray-300 p-3">Cars and car parts</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Noida and Greater Noida</th><td className="border border-gray-300 p-3">Uttar Pradesh</td><td className="border border-gray-300 p-3">Phones, home appliances</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Pune (Ranjangaon, Talegaon)</th><td className="border border-gray-300 p-3">Maharashtra</td><td className="border border-gray-300 p-3">Appliances, cars</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Gurugram</th><td className="border border-gray-300 p-3">Haryana</td><td className="border border-gray-300 p-3">Head offices, trading, engineering</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Suppliers usually follow their main customer. Before you choose land, compare state incentives, power and the distance to that customer. Read <Link href="/manufacturing-company-setup-in-india" className="text-blue-800 font-semibold hover:underline">manufacturing setup in India</Link>.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Korean staff in India</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Pension.</strong> With a certificate from the National Pension Service, posted staff stay in the Korean system for up to 60 months and pay no Indian provident fund. The employer in Korea applies for it.</li>
          <li><strong>Visa.</strong> Staff who work in India need an employment visa and a salary of at least USD 25,000 a year. Engineers who install machines sold to India should check which visa fits. A business visa does not cover productive work.</li>
          <li><strong>Tax.</strong> Pay from Korea for work done in India is still taxed in India. Report both parts in Indian payroll.</li>
          <li><strong>Management.</strong> Indian law requires one director who has stayed in India for 182 days in the year. A new Korean managing director does not meet this in the first months.</li>
        </ul>

        <h2 id="calendar" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two calendars</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Month</th><th scope="col" className="border border-gray-300 p-3 text-left">India</th><th scope="col" className="border border-gray-300 p-3 text-left">Korea</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">March</th><td className="border border-gray-300 p-3">Year closes on 31 March</td><td className="border border-gray-300 p-3">Accounts and tax for the December year</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">April to June</th><td className="border border-gray-300 p-3">Audit work</td><td className="border border-gray-300 p-3">Follow-up reports to the bank: confirm dates</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">July</th><td className="border border-gray-300 p-3">FLA return to the RBI by the 15th</td><td className="border border-gray-300 p-3">Half-year consolidation</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">September</th><td className="border border-gray-300 p-3">Annual meeting by the 30th</td><td className="border border-gray-300 p-3">—</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">October to November</th><td className="border border-gray-300 p-3">Transfer pricing report, tax return</td><td className="border border-gray-300 p-3">Third quarter accounts</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">December</th><td className="border border-gray-300 p-3">GST yearly return</td><td className="border border-gray-300 p-3">Group year end; the Indian company prepares accounts at 31 December</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Setting Up in India from South Korea?"} description={"Tell us what you make, who your customer in India is and when you must start. We will plan the entity, the papers and the dates."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "fema-reporting", "apostille", "immigration"]} />
        <GuideSources sources={[
          { label: "National Pension Service: Korea-India agreement", href: "https://fund.nps.or.kr/jsppage/english/agreement/agreement_02_23_01.jsp" },
          { label: "Korea Ministry of Trade: CEPA upgrade talks", href: "https://english.motir.go.kr/eng/article/EATCLdfa319ada/2711/view" },
          { label: "EY: new India-Korea tax treaty", href: "https://taxnews.ey.com/news/2016-1774-new-india-korea-income-tax-treaty-enters-into-force-and-will-be-effective-in-2017" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Setting Up in India from South Korea?"} description={"Tell us what you make, who your customer in India is and when you must start. We will plan the entity, the papers and the dates."} />
    </main>
  )
}
