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

const PAGE_URL = "https://www.theaucorp.com/merger-of-indian-group-companies"

const toc = [
  { id: "why", label: "When a merger makes sense" },
  { id: "who", label: "Who can use the fast track" },
  { id: "steps", label: "Steps and forms" },
  { id: "foreign", label: "What a foreign owner must also do" },
  { id: "tax", label: "Tax and stamp duty" },
  { id: "after", label: "The first 60 days after approval" },
  { id: "other", label: "Simpler choices to compare" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is a fast track merger in India?", a: "A merger under section 233 of the Companies Act that is approved by the Regional Director instead of the company tribunal. It is open to group companies and several other types." },
  { q: "Can two subsidiaries of the same foreign parent merge by fast track?", a: "Yes. Since the rules changed in September 2025, sister subsidiaries of one parent can use it, if the company being absorbed is not listed." },
  { q: "How long does a fast track merger take?", a: "Often four to six months from the first board meeting. It depends on consents and on whether the Registrar or the liquidator raises questions." },
  { q: "Is RBI approval needed for a merger of two Indian companies?", a: "Usually not, if ownership limits for the sector are respected. Shares issued to the foreign parent are still reported in Form FC-GPR." },
  { q: "Is a merger tax free in India?", a: "It can be for both the companies and the shareholders, when all conditions of the Income-tax Act are met. Stamp duty still applies." },
]

const relatedCards = [
  { title: "Buying an Indian company", desc: "The step before a merger.", href: "/acquire-indian-company" },
  { title: "Closing a subsidiary", desc: "If one company is empty.", href: "/how-to-close-an-indian-subsidiary" },
  { title: "Share valuation", desc: "Exchange ratio and fair value.", href: "/share-valuation-india-registered-valuer-fema" },
  { title: "Secretarial and ROC compliance", desc: "Board and Registrar filings.", href: "/secretarial-roc-compliance" },
  { title: "FC-GPR filing", desc: "Report the new shares.", href: "/fc-gpr-filing" },
  { title: "Demat shares", desc: "Needed before new shares are issued.", href: "/demat-shares-indian-subsidiary" },
]

export default function MergerOfIndianGroupCompaniesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Merging Indian Group Companies: The Fast Track Route"}
        description={"Two or more Indian companies in your group? How the wider fast track merger under section 233 works, who qualifies, the forms, tax, and simpler options."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Group Company Merger" }]} />

      <GuideHero
        eyebrow={"Group restructuring"}
        title={"Merging Indian Group Companies: The Fast Track Route"}
        updated="22 December 2026"
        answer={<>A foreign group with two or more Indian companies can merge them without going to the company tribunal, under the fast track route of section 233 of the Companies Act. Since September 2025 it is open to sister subsidiaries of one parent, and to many unlisted companies with borrowings under ₹200 crore. Owners of 90% of the shares and creditors holding nine-tenths of the debt must agree. The government&apos;s Regional Director approves it, often in four to six months.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="why" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When a merger makes sense</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Groups end up with several Indian companies after buying a business, or when each division sets up its own. Each one needs its own audit, tax return, board meetings and RBI filings.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Reason</th><th scope="col" className="border border-gray-300 p-3 text-left">Is a merger the best answer?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Two service companies with the same owner</th><td className="border border-gray-300 p-3">Often yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">One company is empty, with no staff or contracts</th><td className="border border-gray-300 p-3">No. <Link href="/how-to-close-an-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">Close it</Link> instead</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">One company has old tax disputes</th><td className="border border-gray-300 p-3">Careful. They move to the merged company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">You want to sell one business later</th><td className="border border-gray-300 p-3">No. Keep it separate</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">You want to use one company&apos;s old losses</th><td className="border border-gray-300 p-3">Get tax advice first. Service companies often cannot carry them over</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who can use the fast track</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Merging companies</th><th scope="col" className="border border-gray-300 p-3 text-left">Allowed?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Holding company and its subsidiary</th><td className="border border-gray-300 p-3">Yes, unless the company being absorbed is listed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Two subsidiaries of the same parent</th><td className="border border-gray-300 p-3">Yes, since September 2025, if the one being absorbed is unlisted</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Two unlisted companies, each with borrowings under ₹200 crore and no default</th><td className="border border-gray-300 p-3">Yes, since September 2025</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Small companies and startups</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign parent into its wholly owned Indian subsidiary</th><td className="border border-gray-300 p-3">Yes, with RBI rules and extra conditions</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Demergers, where one business is split off, can use the same route. Everyone else goes to the National Company Law Tribunal, which usually takes 9 to 18 months.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Steps and forms</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Check</strong> the articles, loans, leases and licences for merger clauses.</li>
          <li><strong>Draft the scheme</strong> and get a share exchange ratio from a registered valuer.</li>
          <li><strong>Board approval</strong> in each company.</li>
          <li><strong>Form CAA-9:</strong> notice to the Registrar, the official liquidator and others, who have 30 days to object.</li>
          <li><strong>Form CAA-10:</strong> each company declares that it can pay its debts. Unlisted companies using the ₹200 crore route add an auditor&apos;s certificate in Form CAA-10A.</li>
          <li><strong>Approval</strong> by holders of 90% of the shares and by creditors for nine-tenths of the debt.</li>
          <li><strong>Form CAA-11:</strong> file the approved scheme with the Regional Director within 15 days.</li>
          <li><strong>Order in Form CAA-12.</strong> If nobody objects and the Regional Director stays silent for 60 days, the scheme is treated as approved.</li>
          <li><strong>Form INC-28:</strong> file the order with the Registrar. The absorbed company ends without winding up.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">With one parent and few creditors, step 6 is easy. Collect written consents early.</p>

        <h2 id="foreign" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What a foreign owner must also do</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>The merged company can issue shares to the foreign parent without a fresh approval, if the sector still allows that level of foreign ownership.</li>
          <li>Report the new shares to the RBI in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">Form FC-GPR</Link> within 30 days.</li>
          <li>Clear <Link href="/fema-compounding-late-filing" className="text-blue-800 font-semibold hover:underline">old late filings</Link> in either company first. The authorities will see them.</li>
          <li>Move any <Link href="/parent-company-loan-ecb-india" className="text-blue-800 font-semibold hover:underline">parent loan</Link> to the merged company through the bank.</li>
          <li>The new shares must be in <Link href="/demat-shares-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">demat form</Link>.</li>
        </ul>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tax and stamp duty</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Position</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company tax on the transfer</th><td className="border border-gray-300 p-3">None, if all assets and debts move and holders of at least three-quarters in value of the absorbed company become shareholders of the merged one</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign shareholder</th><td className="border border-gray-300 p-3">No Indian tax on the share swap if the conditions are met. Check the home country too</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Old losses</th><td className="border border-gray-300 p-3">Pass over only for some types of business, such as factories, and with conditions</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST credit</th><td className="border border-gray-300 p-3">Moves with Form ITC-02</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Stamp duty</th><td className="border border-gray-300 p-3">Set by each state, and often the largest cost. Get a figure before you start</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Officers can question a fast track scheme that has no business reason other than tax. Write down the real reasons in the scheme.</p>

        <h2 id="after" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The first 60 days after approval</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Tell customers, suppliers, banks and landlords.</li>
          <li>Move staff with equal terms and continuous service, and join the provident fund accounts.</li>
          <li>Cancel the old GST number, PAN and TAN when their work is done.</li>
          <li>Move contracts, licences, insurance and <Link href="/trademark-registration-india" className="text-blue-800 font-semibold hover:underline">trademarks</Link>.</li>
          <li>Prepare one set of accounts from the appointed date.</li>
        </ol>

        <h2 id="other" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Simpler choices to compare</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Option</th><th scope="col" className="border border-gray-300 p-3 text-left">Good when</th><th scope="col" className="border border-gray-300 p-3 text-left">Typical time</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sell the business from one company to the other</th><td className="border border-gray-300 p-3">You want only part of it</td><td className="border border-gray-300 p-3">2 to 3 months</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Move shares so one company owns the other</th><td className="border border-gray-300 p-3">You want one group, not one company</td><td className="border border-gray-300 p-3">1 to 2 months</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Close the empty company</th><td className="border border-gray-300 p-3">No activity and no debts</td><td className="border border-gray-300 p-3">4 to 8 months</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Fast track merger</th><td className="border border-gray-300 p-3">Both have live business</td><td className="border border-gray-300 p-3">4 to 6 months</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Too Many Indian Companies in Your Group?"} description={"Send us the list of companies, what each one does and its loans. We will compare a merger, a transfer and a closure, with time and cost."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Too Many Indian Companies in Your Group?"} description={"Send us the list of companies, what each one does and its loans. We will compare a merger, a transfer and a closure, with time and cost."} />
    </main>
  )
}
