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

const PAGE_URL = "https://www.theaucorp.com/bank-account-for-indian-subsidiary"

const toc = [
  { id: "who", label: "Who opens it, and when" },
  { id: "documents", label: "Documents the bank asks for" },
  { id: "owners", label: "The 10% rule on owners" },
  { id: "remote", label: "Can directors abroad do this without travelling?" },
  { id: "control", label: "Keeping control from head office" },
  { id: "capital", label: "Receiving the first share capital" },
  { id: "delays", label: "Why banks stall or say no" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can the account be opened before incorporation?", a: "No. The account is in the name of the Indian company, so it needs the certificate of incorporation and PAN. The bank can review the ownership papers beforehand." },
  { q: "Must a director visit the branch?", a: "Usually not a foreign director. A signatory living in India can complete the bank check, and directors abroad send copies certified by a notary or an Indian mission. Each bank has its own practice." },
  { q: "How long does it take?", a: "One to four weeks from a complete file. The ownership review of the foreign parent takes most of that time." },
  { q: "Can the parent have sole signing control?", a: "The board can limit approvals to people at the parent, but the bank must have verified identity documents for each of them and must be able to give them access from abroad. Two approvals, one in India and one abroad, is easier to run." },
  { q: "What purpose code is used for share capital?", a: "P0006, for foreign direct investment in India in equity. Write the purpose in the payment message as well." },
  { q: "Can we use a fintech account instead?", a: "Use an authorised dealer bank for share capital. It issues the papers needed for the RBI filing. Payment apps can be added later for daily expenses." },
]

const relatedCards = [
  { title: "Share capital and funding", desc: "How much to send and how.", href: "/share-capital-for-indian-subsidiary" },
  { title: "FC-GPR filing", desc: "Report the shares within 30 days.", href: "/fc-gpr-filing" },
  { title: "Resident director", desc: "A signatory living in India.", href: "/resident-director-services-india" },
  { title: "Documents checklist", desc: "Everything to collect first.", href: "/documents-required-to-register-subsidiary-in-india" },
]

export default function BankAccountForIndianSubsidiaryPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"How to Open a Bank Account for an Indian Subsidiary of a Foreign Company"}
        description={"How a foreign-owned company opens an Indian bank account: documents, the 10% owner rule, why video ID fails from abroad, share capital and common delays."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Bank Account" }]} />

      <GuideHero
        eyebrow={"Banking"}
        title={"How to Open a Bank Account for an Indian Subsidiary of a Foreign Company"}
        updated="22 December 2026"
        answer={<>The Indian company opens the account itself, after incorporation. The bank needs the company&apos;s papers, a board resolution, and identity documents for the signatories and for everyone who owns more than 10% through the parent. Allow one to four weeks. Directors abroad usually do not travel, but the bank&apos;s video check is blocked outside India, so their papers are certified by a notary or an Indian mission.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who opens it, and when</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The account belongs to the Indian company, so it can be opened only once the certificate of incorporation, PAN and TAN exist. You can pick the bank and clear its questions before that. We start those talks while your documents are being apostilled, so the two stages overlap.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Choose a bank that handles foreign investment every day. It must be an authorised dealer bank, because the same bank receives your share capital, issues the remittance papers and passes your FC-GPR to the RBI. If your group already banks with an international bank that has branches in India, ask its Indian desk too. It knows your ownership, though its minimum balance can be higher.</p>

        <h2 id="documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Documents the bank asks for</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The RBI&apos;s rules for commercial banks set the first list. The bank may add to it.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">For</th><th scope="col" className="border border-gray-300 p-3 text-left">Document</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The Indian company</th><td className="border border-gray-300 p-3">Certificate of incorporation, memorandum and articles, PAN</td><td className="border border-gray-300 p-3">From the incorporation file</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The Indian company</th><td className="border border-gray-300 p-3">Board resolution and authority for the signatories</td><td className="border border-gray-300 p-3">Names who may operate the account and the limits</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The Indian company</th><td className="border border-gray-300 p-3">Registered office and main place of business</td><td className="border border-gray-300 p-3">Bank staff may visit the address</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Signatories and managers</th><td className="border border-gray-300 p-3">Passport or Indian identity document, address proof, photo</td><td className="border border-gray-300 p-3">One set for each person</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Beneficial owners</th><td className="border border-gray-300 p-3">Identity and address documents</td><td className="border border-gray-300 p-3">Everyone above the 10% line, see below</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The foreign parent</th><td className="border border-gray-300 p-3">Register extract, charter, board resolution</td><td className="border border-gray-300 p-3">Notarised and apostilled or legalised</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The group</th><td className="border border-gray-300 p-3">Ownership chart to the individuals at the top, with percentages</td><td className="border border-gray-300 p-3">Signed and dated</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The business</th><td className="border border-gray-300 p-3">Short note: what the company will do, expected money in and out</td><td className="border border-gray-300 p-3">One page is enough</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax status</th><td className="border border-gray-300 p-3">Self-declaration for FATCA and CRS</td><td className="border border-gray-300 p-3">For the company and its controlling persons</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="owners" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The 10% rule on owners</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Indian banks look through companies until they reach people. A beneficial owner of a company is anyone who, alone or with others, directly or through other companies, owns <strong>more than 10%</strong> of its shares, capital or profits, or controls it in another way. Many countries use 25%, so your group&apos;s existing list may be too short for India.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Worked example</h3>

        <p className="text-gray-600 leading-relaxed mb-4">A Dutch BV owns 99.99% of the Indian company. The BV belongs to a founder with 60%, a partner with 28% and an employee pool with 12%. The bank will ask about the founder, the partner and whoever controls the pool.</p>

        <p className="text-gray-600 leading-relaxed mb-4">If nobody crosses 10%, or the parent is listed, the bank records the senior managing official or uses the listed company exemption. Send the listing evidence at the start.</p>

        <h2 id="remote" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Can directors abroad do this without travelling?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Usually yes, but not by video. Under the RBI&apos;s rules, a bank&apos;s video identification system must block connections from outside India. A director sitting in London or Dubai therefore cannot finish that check.</p>

        <p className="text-gray-600 leading-relaxed mb-4">What works instead:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>A signatory in India.</strong> The resident director or an Indian manager completes the bank&apos;s check in person or on video. Group approval limits are set in the resolution.</li>
          <li><strong>Certified copies from abroad.</strong> The RBI accepts copies certified by a notary public abroad, an overseas branch of an Indian bank, or the Indian embassy or consulate where the person lives.</li>
          <li><strong>A visit combined with other work.</strong> If a director is coming to India anyway, plan the bank meeting for that week.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Banks differ in how they apply this. We confirm in writing which copies your bank accepts before anyone sees a notary.</p>

        <h2 id="control" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Keeping control from head office</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Set two approvals for every payment above a limit you choose: one in India, one at the parent.</li>
          <li>Give the Indian signatory &quot;prepare&quot; rights and keep &quot;approve&quot; rights at the parent, if the bank can issue online access to a person abroad.</li>
          <li>Ask for daily statements by email to the parent&apos;s finance team.</li>
          <li>Never let one local person hold sole signing power.</li>
        </ul>

        <h2 id="capital" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Receiving the first share capital</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>The parent sends the money from <strong>its own</strong> account. Money sent by a sister company or a founder does not match the shareholder on file.</li>
          <li>The payment message says it is for equity shares. The RBI purpose code for foreign direct investment in equity is <strong>P0006</strong>.</li>
          <li>The bank issues the inward remittance certificate and the KYC report on the sender. Ask for both the same week.</li>
          <li>The company issues the shares within 60 days of receiving the money.</li>
          <li>The company files <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">Form FC-GPR</Link> within 30 days of issuing them.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Read <Link href="/share-capital-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">share capital and funding</Link> for how much to send.</p>

        <h2 id="delays" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why banks stall or say no</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Cause</th><th scope="col" className="border border-gray-300 p-3 text-left">Fix</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ownership chart stops at a holding company</th><td className="border border-gray-300 p-3">Continue to individuals, with percentages</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Trust, fund or nominee in the chain</th><td className="border border-gray-300 p-3">Send the deed or fund papers and name the controller</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Address of the office cannot be verified</th><td className="border border-gray-300 p-3">Use an address with a name board and someone who can receive the bank officer</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Business described in one vague line</th><td className="border border-gray-300 p-3">Say what you sell, to whom, and expected yearly amounts</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Owner linked to a country that shares a land border with India</th><td className="border border-gray-300 p-3">Check <Link href="/press-note-3-approval-india" className="text-blue-800 font-semibold hover:underline">Press Note 3</Link> before applying</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Crypto, gaming, forex or adult content</th><td className="border border-gray-300 p-3">Ask the bank first; many decline by policy</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Answers take a week across time zones</th><td className="border border-gray-300 p-3">Name one person who replies within a day</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Bank Account Taking Too Long?"} description={"Tell us which bank and what it asked for. We will say what is missing and how to answer."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["kyc", "foreign-investment", "fema-reporting"]} />
        <GuideSources sources={[
          { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Bank Account Taking Too Long?"} description={"Tell us which bank and what it asked for. We will say what is missing and how to answer."} />
    </main>
  )
}
