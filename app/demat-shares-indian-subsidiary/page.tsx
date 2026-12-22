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

const PAGE_URL = "https://www.theaucorp.com/demat-shares-indian-subsidiary"

const toc = [
  { id: "covered", label: "Is your company covered?" },
  { id: "dates", label: "Deadlines" },
  { id: "stops", label: "What stops if you do nothing" },
  { id: "two", label: "Two jobs that run side by side" },
  { id: "parent", label: "Documents a foreign parent needs" },
  { id: "new", label: "Starting a new company? Plan it on day one" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is demat of shares mandatory for private limited companies?", a: "Yes, except for small companies. A company that is a subsidiary of another company cannot be small, so it is covered whatever its size." },
  { q: "Is a wholly owned subsidiary exempt?", a: "A private one is not. The exemption for wholly owned subsidiaries applies to unlisted public companies only." },
  { q: "Can a foreign company open a demat account in India?", a: "Yes, through a bank or broker that is a depository participant. It needs an Indian PAN and apostilled company papers." },
  { q: "What is an ISIN?", a: "A 12-character code that identifies one type of security of one company. NSDL or CDSL issues it when the company applies." },
  { q: "What is Form PAS-6?", a: "A half-yearly report that matches the company's total shares with those held in demat form. It is due within 60 days of 30 September and 31 March." },
]

const relatedCards = [
  { title: "Share capital for a subsidiary", desc: "Issuing the first shares.", href: "/share-capital-for-indian-subsidiary" },
  { title: "Nominee shareholder", desc: "Who holds the second share.", href: "/nominee-shareholder-india" },
  { title: "Secretarial and ROC compliance", desc: "Registers, meetings and filings.", href: "/secretarial-roc-compliance" },
  { title: "Buying an Indian company", desc: "Check demat before you buy.", href: "/acquire-indian-company" },
  { title: "FC-GPR filing", desc: "Report each new share issue.", href: "/fc-gpr-filing" },
  { title: "Documents and apostille checklist", desc: "What to notarise and how.", href: "/documents-required-to-register-subsidiary-in-india" },
]

export default function DematSharesIndianSubsidiaryPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Demat of Shares for a Foreign-Owned Private Company"}
        description={"A foreign-owned private company in India must hold its shares in electronic form. Deadlines, documents the parent needs, and what stops if you do nothing."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Demat of Shares" }]} />

      <GuideHero
        eyebrow={"Demat of shares"}
        title={"Demat of Shares for a Foreign-Owned Private Company"}
        updated="22 December 2026"
        answer={<>Private companies in India must have their shares in electronic (demat) form, unless they are small companies. A subsidiary can never be a small company in law, so foreign-owned subsidiaries are covered from the start, whatever their size. The company needs an ISIN number and the foreign parent needs a demat account in India. Until this is done, the company cannot issue new shares and the owner cannot sell or transfer theirs.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="covered" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Is your company covered?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Company</th><th scope="col" className="border border-gray-300 p-3 text-left">Must it use demat shares?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Subsidiary of a foreign company</th><td className="border border-gray-300 p-3">Yes. A subsidiary or holding company is never a &quot;small company&quot;</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company owned by foreign individuals, above ₹10 crore capital or ₹100 crore turnover</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company owned by individuals, below both limits</th><td className="border border-gray-300 p-3">No, until it crosses one of them</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">LLP, branch or liaison office</th><td className="border border-gray-300 p-3">No shares, so no</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Wholly owned subsidiaries often ask about an exemption. One exists for unlisted <strong>public</strong> companies. It does not cover private companies.</p>

        <h2 id="dates" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Deadlines</h2>
        <p className="text-gray-600 leading-relaxed mb-4">You have 18 months from the end of the first financial year in which the company was not small.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Financial year end</th><th scope="col" className="border border-gray-300 p-3 text-left">Shares in demat by</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">31 March 2023</th><td className="border border-gray-300 p-3">30 June 2025 (extended date)</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">31 March 2024</th><td className="border border-gray-300 p-3">30 September 2025</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">31 March 2025</th><td className="border border-gray-300 p-3">30 September 2026</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">31 March 2026</th><td className="border border-gray-300 p-3">30 September 2027</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If your date has passed, start now. The Registrar in Bengaluru fined a private company for this in August 2026. The larger cost is usually a delayed funding round.</p>

        <h2 id="stops" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What stops if you do nothing</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>No new shares.</strong> Directors and promoters must hold theirs in demat before the company offers more. The parent cannot add capital.</li>
          <li><strong>No transfer.</strong> Paper shares cannot be sold or gifted, even inside your own group.</li>
          <li><strong>No buy-back or bonus issue.</strong></li>
          <li><strong>Penalties</strong> for the company and its officers.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">An ISIN alone is not enough. The shares of the owners must actually be moved into their accounts.</p>

        <h2 id="two" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two jobs that run side by side</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><strong>What the Indian company does</strong></p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Check that its articles allow electronic shares, and change them if needed.</li>
          <li>Appoint a registrar and transfer agent.</li>
          <li>Apply to NSDL or CDSL for an ISIN for each type of security.</li>
          <li>File Form PAS-6 every half-year, within 60 days of 30 September and 31 March.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>What each shareholder does</strong></p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Get an Indian PAN.</li>
          <li>Open a demat account with a depository participant, usually a bank or broker.</li>
          <li>Hand in the paper certificates with a request form.</li>
          <li>Wait for the shares to appear in the account.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">The nominee who holds one share for the parent needs an account too. This is the step most groups forget.</p>

        <h2 id="parent" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Documents a foreign parent needs</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Document</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">PAN card of the parent</th><td className="border border-gray-300 p-3">Apply first; everything else waits for it</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Certificate of incorporation and charter</th><td className="border border-gray-300 p-3">Notarised and apostilled, or consularised</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Board resolution to open the account</th><td className="border border-gray-300 p-3">Names the people who can sign</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">List of directors and authorised signatories</th><td className="border border-gray-300 p-3">With passport and address proof</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ownership chart to the final individual owners</th><td className="border border-gray-300 p-3">The provider must identify them</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax residency declaration</th><td className="border border-gray-300 p-3">FATCA or CRS form</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank details</th><td className="border border-gray-300 p-3">Ask first. Some providers accept a foreign account, others want an Indian one</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Allow 6 to 10 weeks from the first document to shares in the account. Requirements differ between providers, so get the list in writing before you pay for an apostille.</p>

        <h2 id="new" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Starting a new company? Plan it on day one</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The first shares can still be issued on paper within 60 days, and the 18-month period then starts to run. It is easier to do the work early.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Apply for the parent&apos;s PAN together with the <Link href="/documents-required-to-register-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">incorporation papers</Link>.</li>
          <li>Ask for one extra apostilled set for the depository participant.</li>
          <li>Open the accounts before the second round of <Link href="/share-capital-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">share capital</Link>.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Get Your Subsidiary's Shares Into Demat"} description={"Tell us when the company was formed and who holds the shares. We will confirm your deadline and send the document list for the parent."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "NSDL", href: "https://nsdl.co.in/" },
          { label: "CDSL", href: "https://www.cdslindia.com/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Get Your Subsidiary's Shares Into Demat"} description={"Tell us when the company was formed and who holds the shares. We will confirm your deadline and send the document list for the parent."} />
    </main>
  )
}
