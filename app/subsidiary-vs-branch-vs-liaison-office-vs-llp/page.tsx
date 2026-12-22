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

const PAGE_URL = "https://www.theaucorp.com/subsidiary-vs-branch-vs-liaison-office-vs-llp"

const toc = [
  { id: "table", label: "The five options in one table" },
  { id: "pick", label: "Pick by what you plan to do" },
  { id: "tax", label: "The tax difference in numbers" },
  { id: "liaison", label: "What people get wrong about liaison offices" },
  { id: "approval", label: "Approval and time" },
  { id: "change", label: "Changing from one to another" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Which is cheapest to run?", a: "A liaison office has the fewest filings, but it cannot earn. Among those that can, a small LLP may have fewer yearly requirements, though it pays 30% tax plus surcharge. For most foreign companies a subsidiary costs least overall once tax is counted." },
  { q: "Can a liaison office invoice customers?", a: "No. It may only represent the parent, collect information and promote contacts. The parent pays all its costs." },
  { q: "Can a branch become a subsidiary?", a: "Not directly. You register a new company, transfer the business to it and close the branch. The transfer can be taxed, so check it first." },
  { q: "Can a foreign company own an LLP?", a: "Yes, where the sector is open to 100% foreign investment under the automatic route with no performance conditions. At least one designated partner must be resident in India." },
  { q: "Is a wholly owned subsidiary the same as a private limited company?", a: "A wholly owned subsidiary is a private limited company whose shares all belong to the parent, with one share usually held by a nominee." },
  { q: "Does a branch office pay GST?", a: "Yes, on taxable supplies. GST also treats the branch and its head office as separate persons, so services between them need review." },
]

const relatedCards = [
  { title: "Register a subsidiary", desc: "The usual choice.", href: "/india-subsidiary-registration" },
  { title: "Branch office", desc: "Conditions and process.", href: "/branch-office-registration" },
  { title: "Liaison office", desc: "What it may and may not do.", href: "/liaison-office-registration" },
  { title: "Project office", desc: "For a single contract.", href: "/project-office-registration" },
]

export default function SubsidiaryVsBranchVsLiaisonOfficeVsLlpPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Subsidiary, Branch, Liaison Office, Project Office or LLP in India: Which One?"}
        description={"Compare the five ways a foreign company can enter India: what each may do, the tax rate, approval, liability, yearly filings and how each is closed."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Compare Structures" }]} />

      <GuideHero
        eyebrow={"Choosing a structure"}
        title={"Subsidiary, Branch, Liaison Office, Project Office or LLP in India: Which One?"}
        updated="22 December 2026"
        answer={<>Choose a private limited subsidiary if you will hire, sell or earn in India. It needs no prior approval in most sectors, pays about 25.17% tax and limits your liability. Choose a liaison office only to represent the parent with no income, a project office for one contract, and a branch when the parent itself must trade and accepts tax at 35% plus surcharge.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="table" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The five options in one table</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Subsidiary</th><th scope="col" className="border border-gray-300 p-3 text-left">Branch office</th><th scope="col" className="border border-gray-300 p-3 text-left">Liaison office</th><th scope="col" className="border border-gray-300 p-3 text-left">Project office</th><th scope="col" className="border border-gray-300 p-3 text-left">LLP</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Can earn income in India</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes, listed activities only</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Yes, from that project</td><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Income tax rate</th><td className="border border-gray-300 p-3">About 25.17%</td><td className="border border-gray-300 p-3">35% plus surcharge and cess</td><td className="border border-gray-300 p-3">None, as there is no income</td><td className="border border-gray-300 p-3">35% plus surcharge and cess</td><td className="border border-gray-300 p-3">30% plus surcharge and cess</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Approval</th><td className="border border-gray-300 p-3">None in most sectors</td><td className="border border-gray-300 p-3">Bank or RBI</td><td className="border border-gray-300 p-3">Bank or RBI</td><td className="border border-gray-300 p-3">Bank, if the project meets the conditions</td><td className="border border-gray-300 p-3">None where the sector is open to 100% foreign investment without conditions</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Parent&apos;s track record</th><td className="border border-gray-300 p-3">None needed</td><td className="border border-gray-300 p-3">Profit in the last 5 years and net worth of USD 100,000</td><td className="border border-gray-300 p-3">Profit in the last 3 years and net worth of USD 50,000</td><td className="border border-gray-300 p-3">A contract from an Indian company</td><td className="border border-gray-300 p-3">None needed</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Parent&apos;s liability</th><td className="border border-gray-300 p-3">Limited to its shares</td><td className="border border-gray-300 p-3">Full</td><td className="border border-gray-300 p-3">Full</td><td className="border border-gray-300 p-3">Full</td><td className="border border-gray-300 p-3">Limited to its contribution</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Director or manager in India</th><td className="border border-gray-300 p-3">One director resident 182 days</td><td className="border border-gray-300 p-3">Authorised representative</td><td className="border border-gray-300 p-3">Authorised representative</td><td className="border border-gray-300 p-3">Authorised representative</td><td className="border border-gray-300 p-3">One resident designated partner</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Main yearly filings</th><td className="border border-gray-300 p-3">Audit, Registrar, tax, FLA</td><td className="border border-gray-300 p-3">Audit, activity certificate, Registrar, tax</td><td className="border border-gray-300 p-3">Audit, activity certificate, Registrar, tax statement</td><td className="border border-gray-300 p-3">Audit, activity certificate, tax</td><td className="border border-gray-300 p-3">Registrar, tax, FLA; audit above limits</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">How long it lasts</th><td className="border border-gray-300 p-3">No limit</td><td className="border border-gray-300 p-3">No limit</td><td className="border border-gray-300 p-3">Usually 3 years, can be extended</td><td className="border border-gray-300 p-3">Life of the project</td><td className="border border-gray-300 p-3">No limit</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Closing</th><td className="border border-gray-300 p-3">Strike-off or liquidation</td><td className="border border-gray-300 p-3">Bank and Registrar closure</td><td className="border border-gray-300 p-3">Bank and Registrar closure</td><td className="border border-gray-300 p-3">Bank closure</td><td className="border border-gray-300 p-3">Strike-off or winding up</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="pick" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Pick by what you plan to do</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your plan</th><th scope="col" className="border border-gray-300 p-3 text-left">Best fit</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hire a team that works for the parent</th><td className="border border-gray-300 p-3">Subsidiary</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sell to Indian customers</th><td className="border border-gray-300 p-3">Subsidiary</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Manufacture</th><td className="border border-gray-300 p-3">Subsidiary</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Study the market and meet buyers for a year or two</th><td className="border border-gray-300 p-3">Liaison office, or no entity at all</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Build one plant or line under a contract</th><td className="border border-gray-300 p-3">Project office</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Do research or consulting in the parent&apos;s own name</th><td className="border border-gray-300 p-3">Branch office</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Small partner-run consultancy with no outside investors</th><td className="border border-gray-300 p-3">LLP</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hire two or three people before deciding</th><td className="border border-gray-300 p-3"><Link href="/hire-employees-in-india-without-a-company" className="text-blue-800 font-semibold hover:underline">An employer of record</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Share ownership with an Indian partner</th><td className="border border-gray-300 p-3"><Link href="/joint-venture-company-in-india" className="text-blue-800 font-semibold hover:underline">A joint venture company</Link></td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The tax difference in numbers</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Take a profit of ₹1 crore in India.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Subsidiary</th><th scope="col" className="border border-gray-300 p-3 text-left">Branch</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax on profit</th><td className="border border-gray-300 p-3">₹25.17 lakh</td><td className="border border-gray-300 p-3">₹36.40 lakh</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Left after tax</th><td className="border border-gray-300 p-3">₹74.83 lakh</td><td className="border border-gray-300 p-3">₹63.60 lakh</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax when money goes to the parent</th><td className="border border-gray-300 p-3">Dividend tax, often 10% to 15% under a treaty</td><td className="border border-gray-300 p-3">None on the transfer</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Received by the parent at a 10% treaty rate</th><td className="border border-gray-300 p-3">₹67.35 lakh</td><td className="border border-gray-300 p-3">₹63.60 lakh</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Received by the parent at a 15% treaty rate</th><td className="border border-gray-300 p-3">₹63.61 lakh</td><td className="border border-gray-300 p-3">₹63.60 lakh</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">At a 10% dividend rate the subsidiary leaves more in the parent&apos;s hands. At 15% the two are level if all profit is paid out. The subsidiary still wins in practice, because you choose when to pay dividends and your liability is limited.</p>

        <h2 id="liaison" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What people get wrong about liaison offices</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A liaison office may not invoice, sign sales contracts, charge a fee or take a commission. All its costs are paid by the parent through the bank. If its staff negotiate or close deals, the tax office can treat it as a taxable branch, and the bank can refuse to extend it. Details: <Link href="/liaison-office-registration" className="text-blue-800 font-semibold hover:underline">liaison office registration</Link>.</p>

        <h2 id="approval" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Approval and time</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Subsidiary:</strong> 4 to 6 weeks from complete documents, with no prior approval in most sectors.</li>
          <li><strong>Branch, liaison and project offices:</strong> the bank reviews the parent&apos;s accounts first. Some cases go on to the RBI, for example in defence, telecom or for certain countries.</li>
          <li><strong>LLP:</strong> like a company, but only in sectors that are fully open with no conditions.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Investors from countries that share a land border with India need to check <Link href="/press-note-3-approval-india" className="text-blue-800 font-semibold hover:underline">Press Note 3</Link> for a company or LLP.</p>

        <h2 id="change" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Changing from one to another</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A liaison or branch office cannot be converted into a company. You register a new company, move the staff, contracts and assets, and close the office with the bank. Plan three to six months of overlap. A company can become an LLP, and an LLP a company, under set conditions.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Starting with the wrong form is the costly mistake. If you expect to earn income within two years, start with the subsidiary.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Not Sure Which One Fits?"} description={"Tell us what you will do in India in the next two years. A Chartered Accountant will recommend one structure and say why."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["branch-liaison-project", "foreign-investment", "companies", "llp"]} />
        <GuideSources sources={[
          { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Not Sure Which One Fits?"} description={"Tell us what you will do in India in the next two years. A Chartered Accountant will recommend one structure and say why."} />
    </main>
  )
}
