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

const PAGE_URL = "https://www.theaucorp.com/joint-venture-company-in-india"

const toc = [
  { id: "form", label: "Company or contract?" },
  { id: "votes", label: "What your percentage really gives you" },
  { id: "terms", label: "Ten terms to settle before you sign" },
  { id: "exit", label: "Exit: what Indian rules allow" },
  { id: "deadlock", label: "When the partners cannot agree" },
  { id: "approval", label: "Approvals to check" },
  { id: "steps", label: "From first talk to first invoice" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a foreign partner hold 51%?", a: "Yes, in most sectors, and up to 100%. Some sectors have a lower limit or need approval." },
  { q: "Can we agree a fixed exit price?", a: "No. The rules say a foreign investor may not be guaranteed an exit price. You can agree how fair value will be worked out." },
  { q: "Is a 50:50 joint venture a good idea?", a: "It works only with a clear way out of deadlock. Without one, either side can stop the company. Consider a small casting right on defined topics." },
  { q: "Can the Indian partner contribute land instead of cash?", a: "Yes, against shares at a value set by a registered valuer. Check the title, permitted use and stamp duty." },
  { q: "Which law should govern the agreement?", a: "The company itself is always under Indian law. The shareholders' agreement usually is too, with arbitration that can sit outside India." },
  { q: "Do we need a resident director?", a: "Yes. One director must have stayed in India for at least 182 days in the year. The partner's director usually meets this." },
]

const relatedCards = [
  { title: "100% ownership", desc: "When you do not need a partner.", href: "/can-a-foreign-company-own-100-percent-of-an-indian-company" },
  { title: "Share valuation", desc: "Fair value for entry and exit.", href: "/share-valuation-india-registered-valuer-fema" },
  { title: "Manufacturing setup", desc: "Joint venture or own plant.", href: "/manufacturing-company-setup-in-india" },
  { title: "FC-GPR filing", desc: "Report the shares.", href: "/fc-gpr-filing" },
  { title: "Buying an Indian company", desc: "Price rules, checks and FC-TRS.", href: "/acquire-indian-company" },
]

export default function JointVentureCompanyInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Joint Venture Company in India with a Foreign Partner: Structure, Terms and Exit"}
        description={"How a foreign company sets up a joint venture in India: company or contract, what 51% and 26% really give, vetoes, exit pricing and approvals."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Joint Venture" }]} />

      <GuideHero
        eyebrow={"Joint ventures"}
        title={"Joint Venture Company in India with a Foreign Partner: Structure, Terms and Exit"}
        updated="22 December 2026"
        answer={<>Most joint ventures with an Indian partner use a private limited company with a shareholders&apos; agreement. In most sectors a foreign partner may hold any share, up to 100%, without prior approval. Holding 51% lets you win ordinary votes, but the partner can block major decisions with more than 25%. You cannot agree a guaranteed exit price: a foreign partner must exit at fair value on that date.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="form" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Company or contract?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Joint venture company</th><th scope="col" className="border border-gray-300 p-3 text-left">Contract only</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Good for</th><td className="border border-gray-300 p-3">Long-term business with shared assets and staff</td><td className="border border-gray-300 p-3">One project, licence or distribution</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Liability</th><td className="border border-gray-300 p-3">Limited to each partner&apos;s shares</td><td className="border border-gray-300 p-3">Each party liable; can be seen as a partnership</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax</th><td className="border border-gray-300 p-3">Company pays about 25.17%</td><td className="border border-gray-300 p-3">Each party taxed on its part; a foreign party may have a taxable presence</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Setup</th><td className="border border-gray-300 p-3">4 to 6 weeks from complete documents, plus time to negotiate</td><td className="border border-gray-300 p-3">As soon as signed</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Exit</th><td className="border border-gray-300 p-3">Sale of shares under price rules</td><td className="border border-gray-300 p-3">End of contract</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">An LLP is also possible in fully open sectors, but outside investors and later funding are harder.</p>

        <h2 id="votes" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What your percentage really gives you</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your share</th><th scope="col" className="border border-gray-300 p-3 text-left">What you can do alone</th><th scope="col" className="border border-gray-300 p-3 text-left">What you can stop</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">More than 25%</th><td className="border border-gray-300 p-3">Nothing</td><td className="border border-gray-300 p-3">Special resolutions: changing the articles, new shares to outsiders, merging, closing</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">More than 50%</th><td className="border border-gray-300 p-3">Ordinary resolutions: directors, auditor, dividend, accounts</td><td className="border border-gray-300 p-3">The above</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">75% or more</th><td className="border border-gray-300 p-3">Special resolutions too</td><td className="border border-gray-300 p-3">Almost everything</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">90% or more</th><td className="border border-gray-300 p-3">Can start a process to buy out small holders</td><td className="border border-gray-300 p-3">—</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Many foreign partners ask for 51% and stop there. For daily control you need board seats and a list of decisions that require your consent. With 74% to 26% the Indian partner keeps a veto, and with 76% to 24% it does not.</p>

        <h2 id="terms" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Ten terms to settle before you sign</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Purpose.</strong> What the company will do, and what stays outside.</li>
          <li><strong>Money.</strong> Who pays how much and when. What happens if one side does not pay.</li>
          <li><strong>What the partner brings.</strong> Land, licences or customers need a value and proof of title.</li>
          <li><strong>Board.</strong> Seats, chair, quorum. No valid meeting without your director.</li>
          <li><strong>Reserved matters.</strong> Budget, loans, key hires, group contracts, litigation.</li>
          <li><strong>Management.</strong> Who names the managing director and the finance head. Name the finance head yourself if you can.</li>
          <li><strong>Dealings with the partner&apos;s group.</strong> Market price and your consent.</li>
          <li><strong>Brand and know-how.</strong> License them. Do not transfer them. The licence ends when you leave.</li>
          <li><strong>Competition.</strong> Which products and areas each side keeps.</li>
          <li><strong>Deadlock and exit.</strong> See below.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Copy the key terms into the <strong>articles of association</strong>. A right that is only in the shareholders&apos; agreement may not bind the company.</p>

        <h2 id="exit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Exit: what Indian rules allow</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Term</th><th scope="col" className="border border-gray-300 p-3 text-left">Allowed?</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Put option for the foreign partner</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">After at least one year, and at fair value then, not a promised return</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Fixed exit price or guaranteed yield</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">The RBI rules bar an assured exit price</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Right of first refusal</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Usual in private companies</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tag-along and drag-along</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Put them in the articles</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Buying out the Indian partner</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">You pay at least fair value</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Selling to the Indian partner</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">They pay no more than fair value</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Paying part later</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Up to 25% of the price, within 18 months</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">To bring a predictable price, agree on the <strong>method</strong>: which valuer, which standard, which accounts, how to settle a dispute. That is allowed, and avoids most fights.</p>

        <h2 id="deadlock" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When the partners cannot agree</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Write the steps in order: managers talk for 15 days, then the two chief executives for 30, then mediation, then exit. Add arbitration for disputes about the contract, with a neutral seat such as Singapore or London if both sides accept. Indian courts can enforce awards from recognised countries. Keep the company running in the meantime: last year&apos;s budget continues.</p>

        <h2 id="approval" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Approvals to check</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Sector limits.</strong> Defence, insurance, media, multi-brand retail and others have a ceiling or conditions.</li>
          <li><strong>Owners from countries sharing a land border with India.</strong> <Link href="/press-note-3-approval-india" className="text-blue-800 font-semibold hover:underline">Press Note 3</Link> can apply.</li>
          <li><strong>Competition law.</strong> Large groups may need clearance before closing.</li>
          <li><strong>Who controls it.</strong> If foreign owners control the company, its own investments in India count as foreign investment too.</li>
          <li><strong>Partner checks.</strong> Court cases, tax disputes, loans, land title and group companies. Do it before you share know-how.</li>
        </ul>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From first talk to first invoice</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Stage</th><th scope="col" className="border border-gray-300 p-3 text-left">Time</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Confidentiality agreement and term sheet</th><td className="border border-gray-300 p-3">2 to 4 weeks</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Due diligence on the partner</th><td className="border border-gray-300 p-3">3 to 6 weeks</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shareholders&apos; agreement and articles</th><td className="border border-gray-300 p-3">4 to 8 weeks</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company set up, or shares issued in an existing one</th><td className="border border-gray-300 p-3">4 to 6 weeks</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> to the RBI</th><td className="border border-gray-300 p-3">Within 30 days of issuing shares</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A new company is cleaner than buying into the partner&apos;s old one, because it has no past debts.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Planning a Joint Venture in India?"} description={"Tell us the sector, the partner and the split you have in mind. We will check the limits, the control and the exit."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies", "arbitration"]} />
        <GuideSources sources={[
          { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Planning a Joint Venture in India?"} description={"Tell us the sector, the partner and the split you have in mind. We will check the limits, the control and the exit."} />
    </main>
  )
}
