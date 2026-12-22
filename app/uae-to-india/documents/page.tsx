import { RuleSources } from "@/components/guide/RuleSources"
import Link from "@/components/SiteLink"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideServiceBox } from "@/components/guide/GuideServiceBox"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/uae-to-india/documents"

const toc = [
  { id: "chain", label: "The attestation chain, step by step" },
  { id: "list", label: "Which papers, by type of parent" },
  { id: "people", label: "Papers for directors and individual shareholders" },
  { id: "resolution", label: "Wording for the resolution" },
  { id: "mistakes", label: "What gets sent back" },
  { id: "plan", label: "A 10-day plan" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Do free zone papers need extra attestation?", a: "They need the free zone authority's own certification first, then the foreign ministry and the Indian mission. Some free zones issue papers that the ministry can check directly; ask the authority." },
  { q: "Can an Emirates ID replace a passport?", a: "No. India asks foreign directors and shareholders for a passport. The Emirates ID supports the address and residence." },
  { q: "Can I get an apostille in Dubai?", a: "No. The UAE is not a member of the Apostille Convention. Papers need attestation by the UAE foreign ministry and the Indian mission." },
  { q: "Which Indian office do I use?", a: "The Embassy in Abu Dhabi or the Consulate General in Dubai, depending on the emirate. Services are often handled through an outside centre, so check the current process and fee." },
  { q: "Do Indian citizens in Dubai need all this?", a: "Less. An Indian citizen signing personally with an Indian passport has a shorter list. If a UAE company is the shareholder, its papers need the full chain." },
]

const relatedCards = [
  { title: "UAE to India guide", desc: "Structure, tax, cost and timeline.", href: "/uae-to-india" },
  { title: "India-UAE tax treaty", desc: "Rates and the residency certificate.", href: "/uae-to-india/india-uae-dtaa" },
  { title: "Global checklist", desc: "Every paper, with a printable list.", href: "/documents-required-to-register-subsidiary-in-india" },
  { title: "Bank account", desc: "What the bank asks Gulf owners.", href: "/bank-account-for-indian-subsidiary" },
]

export default function UaeToIndiaDocumentsPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"UAE Company Documents and Attestation for an Indian Subsidiary"}
        description={"Which UAE company papers India needs and how to attest them: notary, UAE foreign ministry, then the Indian mission. Mainland, free zone and offshore."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
        isPartOfUrl="https://www.theaucorp.com/uae-to-india"
      />

      <Breadcrumb items={[{ label: "UAE to India", href: "/uae-to-india" }, { label: "UAE documents" }]} />

      <GuideHero
        eyebrow={"UAE documents"}
        title={"UAE Company Documents and Attestation for an Indian Subsidiary"}
        updated="22 December 2026"
        answer={<>The UAE is not in the Hague Apostille Convention, so an apostille is not possible for UAE papers. Each document is notarised, attested by the UAE Ministry of Foreign Affairs, and then authenticated by the Indian Embassy in Abu Dhabi or the Consulate General in Dubai. Arabic papers are translated into English first. Allow one to three weeks for the set.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="chain" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The attestation chain, step by step</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Step</th><th scope="col" className="border border-gray-300 p-3 text-left">Who does it</th><th scope="col" className="border border-gray-300 p-3 text-left">What it proves</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1. Translate Arabic papers</th><td className="border border-gray-300 p-3">Licensed legal translator</td><td className="border border-gray-300 p-3">English text the Indian Registrar can read</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2. Notarise or certify</th><td className="border border-gray-300 p-3">UAE notary public, or the free zone authority for its own papers</td><td className="border border-gray-300 p-3">The signature or the copy is genuine</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">3. Attest</th><td className="border border-gray-300 p-3">UAE Ministry of Foreign Affairs</td><td className="border border-gray-300 p-3">The notary&apos;s or authority&apos;s stamp is genuine</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">4. Authenticate</th><td className="border border-gray-300 p-3">Embassy of India, Abu Dhabi, or Consulate General of India, Dubai</td><td className="border border-gray-300 p-3">The paper is accepted for use in India</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The order matters. The Indian mission will not act on a paper that lacks the ministry&apos;s stamp. Hague membership can change: we check the Convention&apos;s status table, linked below, before each project.</p>

        <h2 id="list" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Which papers, by type of parent</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Paper</th><th scope="col" className="border border-gray-300 p-3 text-left">Mainland LLC</th><th scope="col" className="border border-gray-300 p-3 text-left">Free zone company</th><th scope="col" className="border border-gray-300 p-3 text-left">Offshore company</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Proof of licence</th><td className="border border-gray-300 p-3">Trade licence from the economic department of the emirate</td><td className="border border-gray-300 p-3">Free zone licence</td><td className="border border-gray-300 p-3">Usually no trade licence; certificate of incorporation</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Proof of existence</th><td className="border border-gray-300 p-3">Commercial register extract</td><td className="border border-gray-300 p-3">Certificate of incorporation or formation</td><td className="border border-gray-300 p-3">Certificate of incorporation</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Charter</th><td className="border border-gray-300 p-3">Memorandum of association, often Arabic and English</td><td className="border border-gray-300 p-3">Memorandum and articles, usually English</td><td className="border border-gray-300 p-3">Memorandum and articles</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Owners and managers</th><td className="border border-gray-300 p-3">Shown in the memorandum and licence</td><td className="border border-gray-300 p-3">Share certificate, register, incumbency certificate</td><td className="border border-gray-300 p-3">Incumbency certificate from the registered agent</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Standing</th><td className="border border-gray-300 p-3">Valid licence</td><td className="border border-gray-300 p-3">Certificate of good standing</td><td className="border border-gray-300 p-3">Certificate of good standing</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Decision to invest</th><td className="border border-gray-300 p-3">Shareholders&apos; or manager&apos;s resolution</td><td className="border border-gray-300 p-3">Board or shareholders&apos; resolution</td><td className="border border-gray-300 p-3">Board resolution</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">An offshore company can hold shares, but Indian banks question it more. Expect to explain why it exists and who controls it.</p>

        <h2 id="people" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Papers for directors and individual shareholders</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Passport</strong>, all printed pages, valid for the whole process.</li>
          <li><strong>UAE residence visa and Emirates ID</strong>, as support. They do not replace the passport.</li>
          <li><strong>Address proof in the UAE.</strong> Many residents have a post box and no bill in their name. A bank statement with a street address, a tenancy contract registered with the authority, or a utility bill works better.</li>
          <li><strong>Indian citizens living in the UAE:</strong> an Indian passport and PAN. An Indian home address can be used only if it is still true.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Directors living in the UAE do not count as the <Link href="/resident-director-services-india" className="text-blue-800 font-semibold hover:underline">resident director</Link>, even with an Indian passport.</p>

        <h2 id="resolution" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Wording for the resolution</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The Indian side needs five points in one paper:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>The company will subscribe to a stated number of shares in a company to be formed in India, with the amount in rupees.</li>
          <li>The proposed names of the Indian company.</li>
          <li>The first directors, with passport numbers.</li>
          <li>The person who holds the second share as nominee for the company.</li>
          <li>One authorised person, named, who may sign all Indian and bank papers.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Check who may sign. In a mainland LLC the manager&apos;s powers are listed in the memorandum. If buying shares abroad is not among them, the shareholders sign.</p>

        <h2 id="mistakes" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What gets sent back</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>The licence expires while the file is open. Renew first if fewer than three months remain.</li>
          <li>The translation spells a name differently from the passport.</li>
          <li>The incumbency certificate is several months old.</li>
          <li>A free zone paper was notarised but not certified by the free zone itself.</li>
          <li>Laminated papers. They cannot be stamped.</li>
          <li>Digital attestation was used, but the Indian bank asks for a paper copy. Ask the bank first.</li>
        </ul>

        <h2 id="plan" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A 10-day plan</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Day</th><th scope="col" className="border border-gray-300 p-3 text-left">Action</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1</th><td className="border border-gray-300 p-3">Send us scans; we check names, dates and wording</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2 to 3</th><td className="border border-gray-300 p-3">Order free zone or register certificates; start translation</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">4</th><td className="border border-gray-300 p-3">Sign the resolution before the notary</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">5 to 6</th><td className="border border-gray-300 p-3">Foreign ministry attestation</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">7 to 9</th><td className="border border-gray-300 p-3">Indian Embassy or Consulate</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">10</th><td className="border border-gray-300 p-3">Send scans to us; courier originals for the bank</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">This is a target when every office works to its normal time. Public holidays, Ramadan hours and appointment queues can stretch it to three weeks. Meanwhile we reserve the name and prepare the forms.</p>

        <GuideServiceBox path="/uae-to-india/documents" />

        <GuideCTA title={"Have UAE Papers Ready?"} description={"Send us scans before you pay for attestation. We will tell you what to fix and the order to follow."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["apostille", "companies", "kyc"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Have UAE Papers Ready?"} description={"Send us scans before you pay for attestation. We will tell you what to fix and the order to follow."} />
    </main>
  )
}
