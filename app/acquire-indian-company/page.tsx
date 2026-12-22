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

const PAGE_URL = "https://www.theaucorp.com/acquire-indian-company"

const toc = [
  { id: "routes", label: "Three ways to buy" },
  { id: "allowed", label: "Check first: are you allowed to buy it?" },
  { id: "dd", label: "Due diligence: what to check in an Indian target" },
  { id: "price", label: "Price rules that apply to every deal" },
  { id: "example", label: "Example: deferring part of a ₹20 crore price" },
  { id: "steps", label: "The deal in eight steps" },
  { id: "tax", label: "Tax on the purchase" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a foreign company buy 100% of an Indian company?", a: "Yes, in most sectors and without approval. Some sectors have a cap, and investors from countries that share a land border with India need approval first." },
  { q: "Do we need an Indian company to buy an Indian company?", a: "Not for shares. A foreign company can hold them directly. To buy only the assets or a business, you normally need your own Indian company as the buyer." },
  { q: "What is Form FC-TRS?", a: "It reports a transfer of shares between a resident and a non-resident to the RBI. It is filed on the FIRMS portal within 60 days." },
  { q: "How long does it take to acquire an Indian company?", a: "Two to four months is common for a private company without approvals. Due diligence and fixing old filings take most of it." },
  { q: "Can part of the price depend on future results?", a: "Only within limits. The deferred part cannot be more than 25% of the total price and must be settled within 18 months of the agreement." },
  { q: "What happens to employees when shares are bought?", a: "Their employer does not change, so their contracts continue. In a business purchase, staff move to the new employer and need equal terms and continuous service." },
]

const relatedCards = [
  { title: "Share valuation under FEMA", desc: "Methods and who can sign.", href: "/share-valuation-india-registered-valuer-fema" },
  { title: "Joint venture company", desc: "Sharing ownership with an Indian partner.", href: "/joint-venture-company-in-india" },
  { title: "Merging group companies", desc: "Combine the target with your own company.", href: "/merger-of-indian-group-companies" },
  { title: "Demat shares", desc: "Needed before a transfer.", href: "/demat-shares-indian-subsidiary" },
  { title: "Compounding and late filings", desc: "Fix old RBI gaps.", href: "/fema-compounding-late-filing" },
  { title: "FEMA and RBI compliance", desc: "Our reporting service.", href: "/fema-rbi-compliance" },
]

export default function AcquireIndianCompanyPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"How a Foreign Company Can Buy an Indian Company"}
        description={"Buying shares in an Indian company from abroad: due diligence checks, the FEMA price floor, deferred payment limits, FC-TRS filing, stamp duty and tax."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Acquire an Indian Company" }]} />

      <GuideHero
        eyebrow={"Buying an Indian company"}
        title={"How a Foreign Company Can Buy an Indian Company"}
        updated="22 December 2026"
        answer={<>A foreign company can buy an existing Indian company by purchasing shares from its owners, subscribing to new shares, or buying the business through its own Indian company. Most sectors need no government approval. The price paid to an Indian seller cannot be below fair value certified by a professional. No more than 25% of the price can be deferred, for up to 18 months. The purchase is reported to the RBI in Form FC-TRS within 60 days.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="routes" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Three ways to buy</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Route</th><th scope="col" className="border border-gray-300 p-3 text-left">What you get</th><th scope="col" className="border border-gray-300 p-3 text-left">Good for</th><th scope="col" className="border border-gray-300 p-3 text-left">Main drawback</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Buy existing shares</th><td className="border border-gray-300 p-3">The company with its contracts, staff and licences</td><td className="border border-gray-300 p-3">A clean business you want whole</td><td className="border border-gray-300 p-3">You take its past debts and tax cases too</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Subscribe to new shares</th><td className="border border-gray-300 p-3">A stake; the money goes into the company</td><td className="border border-gray-300 p-3">Funding growth, joint ventures</td><td className="border border-gray-300 p-3">Old owners stay unless they also sell</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Buy the business or assets</th><td className="border border-gray-300 p-3">Only what you list</td><td className="border border-gray-300 p-3">A company with an uncertain past</td><td className="border border-gray-300 p-3">You need an Indian company to be the buyer; contracts and licences must be moved</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If speed is your only reason to buy, compare it with <Link href="/india-subsidiary-registration" className="text-blue-800 font-semibold hover:underline">setting up a new subsidiary</Link>, which takes 4 to 6 weeks from complete documents and carries no history.</p>

        <h2 id="allowed" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Check first: are you allowed to buy it?</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Sector.</strong> Some sectors cap foreign ownership or ask for approval. Check <Link href="/can-a-foreign-company-own-100-percent-of-an-indian-company" className="text-blue-800 font-semibold hover:underline">ownership limits by sector</Link>.</li>
          <li><strong>Your own owners.</strong> A buyer from China, or one with Chinese beneficial owners above the limit, needs <Link href="/press-note-3-approval-india" className="text-blue-800 font-semibold hover:underline">Press Note 3 approval</Link> before the deal.</li>
          <li><strong>Subsidiaries of the target.</strong> If the target owns shares in other Indian companies, those become indirectly foreign-owned as well. The sector rules apply to them and a downstream report is due within 30 days.</li>
          <li><strong>Competition law.</strong> Very large deals need clearance first. One test is a deal value above ₹2,000 crore when the target has substantial business in India. Smaller targets are often exempt.</li>
        </ul>

        <h2 id="dd" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Due diligence: what to check in an Indian target</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">Look for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shares</th><td className="border border-gray-300 p-3">Every past issue and transfer, stamp duty, and whether the shares are <Link href="/demat-shares-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">in demat form</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">RBI filings</th><td className="border border-gray-300 p-3">FC-GPR, FC-TRS and <Link href="/fla-return-filing" className="text-blue-800 font-semibold hover:underline">FLA returns</Link> for earlier foreign money. Gaps may need <Link href="/fema-compounding-late-filing" className="text-blue-800 font-semibold hover:underline">compounding</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Income tax</th><td className="border border-gray-300 p-3">Open notices, losses carried forward, tax not deducted from payments</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST</th><td className="border border-gray-300 p-3">Returns that match the books, credits claimed on unpaid bills</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Employees</th><td className="border border-gray-300 p-3">Provident fund on full wages, gratuity owed, contractors who work like staff</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company law</th><td className="border border-gray-300 p-3">Annual filings up to date, loans to directors, charges registered to banks</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Contracts</th><td className="border border-gray-300 p-3">Clauses that end the contract when the owner changes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Intellectual property</th><td className="border border-gray-300 p-3">Written assignments from founders, staff and freelancers</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Property and licences</th><td className="border border-gray-300 p-3">Lease terms, pollution and factory approvals</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Two findings that should slow you down:</strong> foreign money that was never reported to the RBI, and founders who personally own the software or the brand.</p>

        <h2 id="price" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Price rules that apply to every deal</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Price floor.</strong> When you buy from an Indian resident, you must pay at least fair value. A Chartered Accountant, a merchant banker or a cost accountant certifies it by an accepted method. See <Link href="/share-valuation-india-registered-valuer-fema" className="text-blue-800 font-semibold hover:underline">share valuation under FEMA</Link>.</li>
          <li><strong>Deferred payment.</strong> Up to 25% of the total can be paid later, within 18 months of the agreement. The same limits apply to money held in escrow.</li>
          <li><strong>Claims against the seller.</strong> The seller can indemnify you for up to 25% of the price, for up to 18 months after full payment.</li>
          <li><strong>Earn-outs.</strong> These must fit within the same 25% and 18-month limits. Longer earn-outs need a different design.</li>
        </ul>

        <h2 id="example" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Example: deferring part of a ₹20 crore price</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Amount</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Agreed price</th><td className="border border-gray-300 p-3">₹20 crore</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Fair value certificate</th><td className="border border-gray-300 p-3">₹18 crore, so the price is allowed</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Most that can be deferred or held in escrow</th><td className="border border-gray-300 p-3">₹5 crore, for 18 months</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Least paid at closing</th><td className="border border-gray-300 p-3">₹15 crore</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Stamp duty on the transfer at 0.015%</th><td className="border border-gray-300 p-3">₹30,000</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If fair value were ₹22 crore, the ₹20 crore price would break the rule, even with a willing seller.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The deal in eight steps</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Sign a confidentiality agreement and a short term sheet.</li>
          <li>Run due diligence, usually four to eight weeks for a mid-sized company.</li>
          <li>Get the fair value certificate.</li>
          <li>Sign the share purchase agreement with conditions to fix what you found.</li>
          <li>Move the shares into demat form if they are still on paper.</li>
          <li>Pay through normal banking channels and transfer the shares.</li>
          <li>File <strong>FC-TRS</strong> within 60 days of the transfer or the payment, whichever is earlier. The resident seller or buyer files it. New shares are reported in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> within 30 days.</li>
          <li>Change directors, bank signatories, the auditor and the record of significant owners.</li>
        </ol>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax on the purchase</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Who</th><th scope="col" className="border border-gray-300 p-3 text-left">Tax</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian seller</th><td className="border border-gray-300 p-3">Tax on the gain: 12.5% plus surcharge and cess if unlisted shares were held for more than 24 months</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign seller</th><td className="border border-gray-300 p-3">Indian tax too, unless a treaty protects it. The buyer must deduct the tax before paying</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Buyer</th><td className="border border-gray-300 p-3">May be taxed if it pays less than the tax value of the shares</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Target</th><td className="border border-gray-300 p-3">A change of more than 49% in voting power can cancel old tax losses in an unlisted company</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Ask for the tax value and the FEMA value at the same time. They use different methods and can give different answers.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Looking at an Indian Company to Buy?"} description={"Tell us the target's business, the stake and the price range. We will list the approvals, the price rules and the checks to run before you sign."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "fema-reporting", "companies"]} />
        <GuideSources sources={[
          { label: "Competition Commission of India", href: "https://www.cci.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Looking at an Indian Company to Buy?"} description={"Tell us the target's business, the stake and the price range. We will list the approvals, the price rules and the checks to run before you sign."} />
    </main>
  )
}
