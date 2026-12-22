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

const PAGE_URL = "https://www.theaucorp.com/taiwan-to-india"

const toc = [
  { id: "facts", label: "Taiwan to India at a glance" },
  { id: "border", label: "First question: does the land-border rule apply to you?" },
  { id: "holding", label: "Invest from Taiwan, or through an offshore company?" },
  { id: "papers", label: "Preparing Taiwanese papers" },
  { id: "taiwan", label: "What to file in Taiwan" },
  { id: "where", label: "Where Taiwanese companies look first" },
  { id: "staff", label: "Posting Taiwanese engineers" },
  { id: "plan", label: "Your first ten weeks" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a Taiwanese company own 100% of an Indian company?", a: "Yes, in most sectors. Because the land-border rule does not mention Taiwan, ask the Indian bank to confirm the route in writing before you invest." },
  { q: "Do documents from Taiwan need an apostille for India?", a: "No, an apostille is not available. Taiwan is not in the convention, so papers are notarised in Taiwan and authenticated through the India-Taipei Association." },
  { q: "Is there a tax treaty between India and Taiwan?", a: "Yes, an agreement signed in 2011 between the two representative offices. It limits Indian tax to 12.5% on dividends and 10% on interest, royalties and technical fees." },
  { q: "Do we need a director who lives in India?", a: "Yes, one director must stay in India for at least 182 days in the financial year. We can provide a resident director at the start." },
  { q: "Should we use our Hong Kong company as the shareholder?", a: "Usually not. Indian authorities treat Hong Kong investors as land-border investors, so prior approval is needed." },
  { q: "How long does it take from Taiwan?", a: "About ten weeks in total: two to four weeks for papers, then four to six weeks for the company and the bank account." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Press Note 3 approval", desc: "If Chinese ownership is involved.", href: "/press-note-3-approval-india" },
  { title: "Manufacturing company setup", desc: "Plants, permits and incentives.", href: "/manufacturing-company-setup-in-india" },
  { title: "Withholding tax and treaty rates", desc: "Taiwan compared with 29 other countries.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Resident director service", desc: "For your first year.", href: "/resident-director-services-india" },
  { title: "Import export code", desc: "Bring in machines and parts.", href: "/import-export-code-india" },
]

export default function TaiwanToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Set Up a Subsidiary in India from Taiwan"}
        description={"For Taiwanese companies entering India: papers without an apostille, the land-border question, 12.5% dividend tax, Taiwan filings, locations and full cost."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Taiwan to India" }]} />

      <GuideHero
        eyebrow={"Taiwan to India"}
        title={"Set Up a Subsidiary in India from Taiwan"}
        updated="22 December 2026"
        answer={<>A Taiwanese company can own 100% of an Indian private limited company in most sectors, including electronics manufacturing and software. Two things differ from other countries. Taiwan is not part of the Apostille Convention, so papers must be notarised and then authenticated for use in India. And India&apos;s rule on investors from land-border countries does not mention Taiwan by name, so get the bank&apos;s view in writing before you send money. Dividends to a Taiwanese parent are taxed at 12.5% in India.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="facts" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Taiwan to India at a glance</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Position</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ownership</th><td className="border border-gray-300 p-3">Up to 100% in most sectors</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Papers</th><td className="border border-gray-300 p-3">Notary in Taiwan, then authentication. No apostille</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax agreement</th><td className="border border-gray-300 p-3">In force since 2011</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend tax in India</th><td className="border border-gray-300 p-3">12.5%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest, royalty and technical fees</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Social security agreement</th><td className="border border-gray-300 p-3">None, so Indian provident fund applies to posted staff</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Investment protection agreement</th><td className="border border-gray-300 p-3">Signed in 2018</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Working day</th><td className="border border-gray-300 p-3">Taipei is 2 hours 30 minutes ahead of India</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Setup time</th><td className="border border-gray-300 p-3">4 to 6 weeks from complete documents</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Our fee</th><td className="border border-gray-300 p-3">USD 750 to 1,000</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="border" className="text-2xl font-bold text-gray-900 mt-12 mb-4">First question: does the land-border rule apply to you?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Investors from a country that shares a land border with India need <Link href="/press-note-3-approval-india" className="text-blue-800 font-semibold hover:underline">government approval</Link>. So do investors whose real owners come from such a country. The rule was updated in March 2026.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>The official text gives no list of countries, and it does not mention Taiwan.</strong> We have not found a published statement that settles it either way. Here is how to handle that:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your owners</th><th scope="col" className="border border-gray-300 p-3 text-left">What to do</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Taiwanese company with only Taiwanese individuals behind it</th><td className="border border-gray-300 p-3">Ask the Indian bank to confirm the route in writing before you incorporate</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Some shareholders from mainland China or Hong Kong</th><td className="border border-gray-300 p-3">Add up their share and any control rights. Above the limit, approval is needed</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The investment comes through your Hong Kong or mainland company</th><td className="border border-gray-300 p-3">Plan for approval</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Listed parent with small unknown holders</th><td className="border border-gray-300 p-3">Prepare the shareholder register and the list of major holders</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Do this in week one. A bank that raises the question after the money has landed can hold up the share issue, and shares must be issued within 60 days.</p>

        <h2 id="holding" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Invest from Taiwan, or through an offshore company?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many Taiwanese groups hold foreign factories through a company in the British Virgin Islands, Samoa, Hong Kong or Singapore. For India, compare them first.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Shareholder</th><th scope="col" className="border border-gray-300 p-3 text-left">Indian tax on dividends</th><th scope="col" className="border border-gray-300 p-3 text-left">Point to note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Taiwanese company</th><td className="border border-gray-300 p-3">12.5%</td><td className="border border-gray-300 p-3">Simple; needs a Taiwanese tax residency certificate</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Singapore company</th><td className="border border-gray-300 p-3">10% from a 25% holding, otherwise 15%</td><td className="border border-gray-300 p-3">Needs real activity in Singapore</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hong Kong company</th><td className="border border-gray-300 p-3">5%</td><td className="border border-gray-300 p-3">Treated as a land-border investor, so approval is needed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">British Virgin Islands or Samoa company</th><td className="border border-gray-300 p-3">About 21% to 22%</td><td className="border border-gray-300 p-3">No tax treaty on dividends with India</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The offshore route that worked for a plant in China or Vietnam is often the most expensive for India.</p>

        <h2 id="papers" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Preparing Taiwanese papers</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Collect:</strong> the company registration certificate and change registration card from the Ministry of Economic Affairs, the articles, a board resolution, and passports of the directors.</li>
          <li><strong>Translate</strong> into English. Names must be spelled the same as in the passports.</li>
          <li><strong>Notarise</strong> with a Taiwan court or a licensed private notary.</li>
          <li><strong>Authenticate</strong> at the Bureau of Consular Affairs of the Ministry of Foreign Affairs, if asked.</li>
          <li><strong>Authenticate for India</strong> at the India-Taipei Association in Taipei.</li>
          <li><strong>Send</strong> the originals to us by courier.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Allow two to four weeks. Confirm the current order of steps and the fee with the India-Taipei Association before you start. A director who is visiting India can sign some forms before an Indian notary, with a valid visa and entry stamp.</p>

        <h2 id="taiwan" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to file in Taiwan</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Outbound investment.</strong> Report it to the Department of Investment Review at the Ministry of Economic Affairs. Large amounts need approval before the money leaves. Smaller ones can be filed afterwards. Check the current limit.</li>
          <li><strong>Controlled foreign company rules.</strong> Since 2023 Taiwan can tax undistributed profit of a low-tax foreign company. India&apos;s tax rate of about 25% usually keeps an active subsidiary out, but include it in the yearly check.</li>
          <li><strong>Tax credit.</strong> Keep the Indian tax certificates. Indian tax on dividends, interest and fees can be credited in Taiwan within limits.</li>
          <li><strong>Different year ends.</strong> Taiwanese companies usually close in December and Indian companies in March. We send a December pack for your group accounts.</li>
        </ul>

        <h2 id="where" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where Taiwanese companies look first</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Region</th><th scope="col" className="border border-gray-300 p-3 text-left">Known for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tamil Nadu (Chennai, Sriperumbudur, Hosur)</th><td className="border border-gray-300 p-3">Electronics assembly, footwear, ports</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Karnataka (Bengaluru, Kolar)</th><td className="border border-gray-300 p-3">Electronics, design teams, machine tools</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Telangana (Hyderabad)</th><td className="border border-gray-300 p-3">Electronics, components, pharma</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Gujarat (Dholera, Sanand)</th><td className="border border-gray-300 p-3">Semiconductors, chemicals, vehicles</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Uttar Pradesh (Noida, Greater Noida)</th><td className="border border-gray-300 p-3">Phones and accessories</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Ask for the state incentive in writing before you sign for land. Read <Link href="/manufacturing-company-setup-in-india" className="text-blue-800 font-semibold hover:underline">manufacturing company setup</Link>, or the city pages for <Link href="/company-registration-in-chennai" className="text-blue-800 font-semibold hover:underline">Chennai</Link>, <Link href="/company-registration-in-bengaluru" className="text-blue-800 font-semibold hover:underline">Bengaluru</Link>, <Link href="/company-registration-in-hyderabad" className="text-blue-800 font-semibold hover:underline">Hyderabad</Link> and <Link href="/company-registration-in-noida" className="text-blue-800 font-semibold hover:underline">Noida</Link>.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Posting Taiwanese engineers</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Visa.</strong> Employment visas have a minimum salary and are for skilled work. Installation teams need the right visa too, so do not use a business visa for factory work.</li>
          <li><strong>Provident fund.</strong> With no social security agreement, 12% from the employee and 12% from the employer is due on the full salary, from the first day.</li>
          <li><strong>Tax.</strong> Salary for work in India is taxed in India, even if paid in Taipei.</li>
          <li><strong>Recharges.</strong> If Taipei pays and recharges the salary, read <Link href="/secondment-to-india-gst-tax" className="text-blue-800 font-semibold hover:underline">secondment: GST and tax</Link>.</li>
        </ul>

        <h2 id="plan" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Your first ten weeks</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Weeks</th><th scope="col" className="border border-gray-300 p-3 text-left">Work</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1</th><td className="border border-gray-300 p-3">Ownership chart, land-border check, name choice</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2 to 4</th><td className="border border-gray-300 p-3">Papers notarised and authenticated</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">5 to 6</th><td className="border border-gray-300 p-3">Company registered, with PAN and TAN</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">7 to 8</th><td className="border border-gray-300 p-3">Bank account opened, capital received</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">9 to 10</th><td className="border border-gray-300 p-3">Shares issued, <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> filed, GST and <Link href="/import-export-code-india" className="text-blue-800 font-semibold hover:underline">importer code</Link></td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Our fee of USD 750 to 1,000 covers registration, government fees for share capital up to ₹10 lakh, the bank account and the RBI filing. Notary, authentication, translation and courier costs in Taiwan are extra. <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">Full cost guide</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Planning to Enter India from Taiwan?"} description={"Send us your ownership chart and your plan. We will check the investment route, list the papers to authenticate and give you a fixed fee."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "DPIIT Press Note 2 (2026 Series)", href: "https://www.dpiit.gov.in/static/uploads/2026/03/b9da5830b052c2f2d788593e97d07c63.pdf" },
          { label: "India-Taipei Association", href: "https://www.india.org.tw/" },
          { label: "Taiwan Ministry of Economic Affairs", href: "https://www.moea.gov.tw/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Planning to Enter India from Taiwan?"} description={"Send us your ownership chart and your plan. We will check the investment route, list the papers to authenticate and give you a fixed fee."} />
    </main>
  )
}
