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

const PAGE_URL = "https://www.theaucorp.com/hire-employees-in-india-without-a-company"

const toc = [
  { id: "compare", label: "The three ways compared" },
  { id: "breakeven", label: "When does a company become cheaper?" },
  { id: "pe", label: "The tax risk people overlook" },
  { id: "contractor", label: "When a contractor is really an employee" },
  { id: "ip", label: "Who owns the work?" },
  { id: "eor-check", label: "Eight questions for an EOR" },
  { id: "move", label: "Moving EOR staff to your own company" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is EOR legal in India?", a: "There is no separate EOR law. Providers employ people under normal labour law and supply their services to you. Rules on contract labour can apply, so ask the provider which licences and registrations it holds." },
  { q: "When does a contractor become an employee?", a: "When the facts look like employment: full-time work for one client, fixed hours, your tools and a fixed monthly payment. The written title does not decide it." },
  { q: "How many staff justify a company?", a: "Divide the company's yearly fixed cost by the EOR's yearly fee per person. Many foreign companies reach the point at a small team, and earlier if they sell in India." },
  { q: "Can we pay an Indian employee directly from abroad?", a: "You can employ someone directly, but you then need Indian registrations for salary tax and provident fund, and the risk of a tax presence is high. Few companies do it." },
  { q: "Can an EOR employee get stock options?", a: "Yes, from the foreign parent, if the plan allows people who are not group employees. Check the plan and Indian tax first." },
  { q: "Can we use a liaison office to hire?", a: "A liaison office may hire staff for its permitted work only. It cannot run an engineering or service team for the parent." },
]

const relatedCards = [
  { title: "Cost of hiring", desc: "Salary and employer costs, with examples.", href: "/cost-of-hiring-employees-in-india" },
  { title: "EOR for US companies", desc: "The US view on EOR or subsidiary.", href: "/usa-to-india/eor-vs-subsidiary" },
  { title: "Subsidiary registration", desc: "4 to 6 weeks, fixed fee.", href: "/india-subsidiary-registration" },
  { title: "Compare structures", desc: "Subsidiary, branch, liaison, LLP.", href: "/subsidiary-vs-branch-vs-liaison-office-vs-llp" },
]

export default function HireEmployeesInIndiaWithoutACompanyPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Hire Employees in India Without a Company: EOR, Contractor or Subsidiary"}
        description={"Three ways to hire in India before you have a company: employer of record, contractor or your own subsidiary. Cost break-even, tax risk and who owns the work."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Hire Without a Company" }]} />

      <GuideHero
        eyebrow={"Hiring first"}
        title={"Hire Employees in India Without a Company: EOR, Contractor or Subsidiary"}
        updated="22 December 2026"
        answer={<>You can hire in India without a company in two ways. An employer of record (EOR) employs the person for you, for a monthly fee. A contractor invoices you directly, which suits short, independent work only. Once you have a team doing core work, your own subsidiary usually costs less and gives you control. Compare the EOR&apos;s yearly fee with the company&apos;s yearly fixed cost.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The three ways compared</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Contractor</th><th scope="col" className="border border-gray-300 p-3 text-left">Employer of record</th><th scope="col" className="border border-gray-300 p-3 text-left">Own subsidiary</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Time to start</th><td className="border border-gray-300 p-3">Days</td><td className="border border-gray-300 p-3">One to three weeks</td><td className="border border-gray-300 p-3">4 to 6 weeks from complete documents</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Legal employer</th><td className="border border-gray-300 p-3">None</td><td className="border border-gray-300 p-3">The EOR</td><td className="border border-gray-300 p-3">Your Indian company</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Monthly cost</th><td className="border border-gray-300 p-3">Invoice</td><td className="border border-gray-300 p-3">Salary, employer contributions and a fee per person</td><td className="border border-gray-300 p-3">Salary, employer contributions and fixed running costs</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Provident fund, gratuity</th><td className="border border-gray-300 p-3">Not provided</td><td className="border border-gray-300 p-3">Through the EOR</td><td className="border border-gray-300 p-3">Through your company</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Can sign Indian customers</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who owns the work</th><td className="border border-gray-300 p-3">Whoever the contract says; needs an assignment</td><td className="border border-gray-300 p-3">Needs two links: person to EOR, EOR to you</td><td className="border border-gray-300 p-3">Your company, by contract</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Main risk</th><td className="border border-gray-300 p-3">Treated as an employee</td><td className="border border-gray-300 p-3">Tax presence; depends on the EOR&apos;s standards</td><td className="border border-gray-300 p-3">Yearly filings</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Best for</th><td className="border border-gray-300 p-3">A defined project</td><td className="border border-gray-300 p-3">1 to about 10 people, testing</td><td className="border border-gray-300 p-3">A lasting team, sales, or sensitive work</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="breakeven" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When does a company become cheaper?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Use this sum with your own quotes:</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Break-even team = yearly fixed cost of the company ÷ (EOR fee per person per month × 12)</strong></p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Example</h3>

        <p className="text-gray-600 leading-relaxed mb-4">An EOR quotes USD 300 per person per month, which is USD 3,600 a year. Suppose your company&apos;s fixed cost is USD 9,000 a year: accounting from USD 2,880, plus audit, tax and filings from your written quote. Then 9,000 ÷ 3,600 = 2.5. From three people, the company costs less to run. Add the one-time setup of USD 750 to 1,000.</p>

        <p className="text-gray-600 leading-relaxed mb-4">These figures show the method. Put in the two quotes you receive. Then ask what the sum cannot show: do you want to be the employer, sign customers and own the work directly?</p>

        <h2 id="pe" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The tax risk people overlook</h2>
        <p className="text-gray-600 leading-relaxed mb-4">An EOR solves employment law. It does not solve company tax. India can tax your foreign company if its people in India create a <strong>permanent establishment</strong>. The main triggers:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Someone in India regularly agrees or closes contracts for you.</li>
          <li>You have a fixed place there that you control, such as an office rented for the team.</li>
          <li>Managers visit or direct work in India for long periods. Many treaties count service days.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Safer habits: keep contract signing at home, give sales staff in India a marketing role only, and write down who decides what. If the team will sell, set up a company. See <Link href="/usa-to-india/dtaa-pe-risk" className="text-blue-800 font-semibold hover:underline">permanent establishment in the US treaty</Link> for an example.</p>

        <h2 id="contractor" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When a contractor is really an employee</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Titles do not decide it. Officers and courts look at how the work is done.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Points to employee</th><th scope="col" className="border border-gray-300 p-3 text-left">Points to contractor</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Works only for you, full time</th><td className="border border-gray-300 p-3">Has several clients</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">You set hours and leave</th><td className="border border-gray-300 p-3">Sets own time and method</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Uses your laptop and email</th><td className="border border-gray-300 p-3">Uses own tools</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Paid the same each month</th><td className="border border-gray-300 p-3">Paid by result or milestone</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Has been there for years</th><td className="border border-gray-300 p-3">Project has an end date</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If the person is found to be an employee, provident fund, gratuity and other dues can be claimed for past years, with interest. Tell contractors about their own duties too: they may need GST registration when they earn above the limit.</p>

        <h2 id="ip" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who owns the work?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Under Indian copyright law, work made by an employee usually belongs to the employer. With an EOR the employer is the EOR, not you. With a contractor, the work belongs to the contractor until it is assigned in writing.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Ask for:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>An assignment from the person, covering all countries and the full term. Without those words, Indian law presumes India only and five years.</li>
          <li>An assignment from the EOR to your company.</li>
          <li>Confidentiality that lasts after the person leaves.</li>
          <li>For inventions, a promise to sign patent papers. An inventor living in India may need permission before filing first abroad.</li>
        </ol>

        <h2 id="eor-check" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Eight questions for an EOR</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Is the Indian employer your own company or a partner?</li>
          <li>Can you show last month&apos;s provident fund receipts?</li>
          <li>Is gratuity collected monthly or billed at exit?</li>
          <li>What is the fee, and on what is it calculated?</li>
          <li>What currency margin do you add?</li>
          <li>What happens to laptops and data when someone leaves?</li>
          <li>What do we pay if we move the staff to our own company?</li>
          <li>How many days&apos; notice ends the contract?</li>
        </ol>

        <h2 id="move" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Moving EOR staff to your own company</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Week</th><th scope="col" className="border border-gray-300 p-3 text-left">Step</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1 to 6</th><td className="border border-gray-300 p-3">Set up the company and its <Link href="/bank-account-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">bank account</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">5 to 7</th><td className="border border-gray-300 p-3">Provident fund, insurance and state registrations</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">6</th><td className="border border-gray-300 p-3">Offer letters with the same pay and a decision on past service</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">8</th><td className="border border-gray-300 p-3">Staff resign from the EOR and join your company on the 1st of the month</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">9</th><td className="border border-gray-300 p-3">Provident fund moved; final pay from the EOR checked</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Decide early whether you will count the years with the EOR for gratuity. Staff ask this first, and a clear yes keeps them.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"EOR or Your Own Company?"} description={"Send us the EOR quote and your hiring plan. We will work out the break-even and the tax risk."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["social-security", "industrial-relations", "copyright"]} />
        <GuideSources sources={[
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"EOR or Your Own Company?"} description={"Send us the EOR quote and your hiring plan. We will work out the break-even and the tax risk."} />
    </main>
  )
}
