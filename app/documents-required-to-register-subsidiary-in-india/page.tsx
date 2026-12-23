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

const PAGE_URL = "https://www.theaucorp.com/documents-required-to-register-subsidiary-in-india"

const toc = [
  { id: "checklist", label: "The full checklist" },
  { id: "parent", label: "From the parent company" },
  { id: "people", label: "From directors and shareholders" },
  { id: "india", label: "In India: the registered office" },
  { id: "legalisation", label: "Notary, apostille or legalisation: by country" },
  { id: "translation", label: "Translation" },
  { id: "rejections", label: "Six reasons a set is sent back" },
  { id: "order", label: "The order that saves time" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Do all documents need an apostille?", a: "No. Papers signed or issued outside India need notarisation and an apostille, or legalisation by the Indian mission. Indian documents, photos, emails and phone numbers do not." },
  { q: "How recent must address proof be?", a: "The utility bill for the Indian office must not be older than two months. For directors abroad, use a bank statement or bill from the last two months to be safe." },
  { q: "Is a board resolution always needed?", a: "Yes, when a company is the shareholder. It proves that the parent decided to invest and shows who may sign for it." },
  { q: "Can directors sign electronically?", a: "Yes, for the Indian forms, once each director has an Indian digital signature certificate. The parent documents that are notarised abroad are usually signed by hand." },
  { q: "What if my country is not in the Hague Apostille Convention?", a: "The document is notarised, attested by your foreign ministry where required, and then authenticated by the Indian embassy or consulate. The UAE follows this route." },
  { q: "Do we need to visit India to sign?", a: "No. The documents are signed and authenticated in your country and the filings are made online." },
]

const relatedCards = [
  { title: "Register an Indian subsidiary", desc: "What the service includes and the fixed fee.", href: "/india-subsidiary-registration" },
  { title: "How long it takes", desc: "The timeline from documents to bank account.", href: "/how-long-to-set-up-a-subsidiary-in-india" },
  { title: "Open the bank account", desc: "What the bank asks for after incorporation.", href: "/bank-account-for-indian-subsidiary" },
  { title: "Nominee shareholder", desc: "Who can hold the second share.", href: "/nominee-shareholder-india" },
]

export default function DocumentsRequiredToRegisterSubsidiaryInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Documents Required to Register a Subsidiary in India: Checklist for Foreign Companies"}
        description={"Every document a foreign parent, its directors and the Indian office need for registration in India, with the apostille route by country and a printable list."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Documents Checklist" }]} />

      <GuideHero
        eyebrow={"Document checklist"}
        title={"Documents Required to Register a Subsidiary in India: Checklist for Foreign Companies"}
        updated="22 December 2026"
        answer={<>You need three sets. From the parent: certificate of incorporation, charter documents and a board resolution. From each director and shareholder: passport, recent address proof and a photo. In India: proof of the registered office, a recent utility bill and the owner&apos;s no-objection letter. Papers signed abroad are notarised and then apostilled, or legalised by the Indian mission where no apostille is available.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="checklist" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The full checklist</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Document</th><th scope="col" className="border border-gray-300 p-3 text-left">Who gives it</th><th scope="col" className="border border-gray-300 p-3 text-left">Notary and apostille?</th><th scope="col" className="border border-gray-300 p-3 text-left">Check before sending</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Certificate of incorporation or register extract</th><td className="border border-gray-300 p-3">Parent company</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Current name; issued recently</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Charter: articles, bylaws or statutes</th><td className="border border-gray-300 p-3">Parent company</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Latest amended version, all pages</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Board resolution approving the Indian company</th><td className="border border-gray-300 p-3">Parent company</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Names the amount, the shares, the directors and the person who signs</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Passport</th><td className="border border-gray-300 p-3">Each foreign director and individual shareholder</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Valid; signature page included</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Address proof: bank statement, utility bill or driving licence</th><td className="border border-gray-300 p-3">Each foreign director and individual shareholder</td><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Recent; same address as in the forms</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Passport-size photo, email, mobile number</th><td className="border border-gray-300 p-3">Each director</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Email and mobile must be the person&apos;s own; codes are sent to both</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">PAN, Aadhaar or passport, address proof</th><td className="border border-gray-300 p-3">Indian resident director</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Name matches PAN exactly</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Lease, ownership proof or authority letter for the office</th><td className="border border-gray-300 p-3">Office owner in India</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Signed by the owner</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Utility bill for the office</th><td className="border border-gray-300 p-3">Office owner in India</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Not older than two months</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">No-objection letter</th><td className="border border-gray-300 p-3">Office owner in India</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Allows the company to use the address</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4"><a href="/downloads/india-subsidiary-document-checklist.pdf" download className="text-blue-800 font-semibold hover:underline">Download the one-page checklist (PDF)</a> and send it to whoever collects the papers.</p>

        <h2 id="parent" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From the parent company</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Indian law needs to see that the parent exists, that it decided to invest, and who may sign for it.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Proof the parent exists.</strong> A certificate of incorporation, a register extract or a certificate of good standing, depending on your country.</li>
          <li><strong>Charter documents.</strong> Articles, bylaws, constitution or statutes. The Indian bank asks for them again, so order two certified sets.</li>
          <li><strong>Board resolution.</strong> It should name the Indian company (with two name options), the number and value of shares, the first directors, the nominee for the second share, and one authorised signatory.</li>
          <li><strong>Ownership chart.</strong> The Registrar does not ask for it at filing, but the bank will. Show every layer up to the individuals who own more than 10%.</li>
        </ul>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Board resolution wording that works</h3>

        <p className="text-gray-600 leading-relaxed mb-4">&quot;Resolved that the company subscribe to [number] equity shares of ₹10 each in a private limited company to be incorporated in India, and that [name, title, passport number] be authorised to sign the memorandum and articles, all forms and all bank documents on behalf of the company.&quot;</p>

        <h2 id="people" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From directors and shareholders</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A private limited company needs at least two directors and two shareholders. One person can be both a director and a nominee shareholder.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Every director needs a digital signature certificate. The provider checks identity on video, so the director should have the passport at hand.</li>
          <li>Director identification numbers for up to three first directors are allotted through the incorporation form itself.</li>
          <li>One director must have stayed in India for at least 182 days in the financial year. If you have nobody, see <Link href="/resident-director-services-india" className="text-blue-800 font-semibold hover:underline">resident director services</Link>.</li>
          <li>Names must be spelled the same way on the passport, the address proof and the forms. A missing middle name is a common reason for a set to be sent back.</li>
        </ul>

        <h2 id="india" className="text-2xl font-bold text-gray-900 mt-12 mb-4">In India: the registered office</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The company must have a registered office within 30 days of incorporation. Most foreign parents give the address in the incorporation form. You need proof of the premises, a utility bill no older than two months and the owner&apos;s no-objection letter. A leased office, a co-working space with proper papers or <Link href="/registered-office-service-india" className="text-blue-800 font-semibold hover:underline">our registered office service</Link> can all work.</p>

        <h2 id="legalisation" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Notary, apostille or legalisation: by country</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Rule 13(5) of the Companies (Incorporation) Rules, 2014 decides how foreign signatures are proved. Three routes exist, and your country decides which one applies.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Country where the paper is signed</th><th scope="col" className="border border-gray-300 p-3 text-left">Route</th><th scope="col" className="border border-gray-300 p-3 text-left">Who issues it</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">USA</th><td className="border border-gray-300 p-3">Notary, then apostille</td><td className="border border-gray-300 p-3">Secretary of State of the state concerned</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UK</th><td className="border border-gray-300 p-3">Notary or solicitor, then apostille</td><td className="border border-gray-300 p-3">Foreign, Commonwealth and Development Office</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Singapore</th><td className="border border-gray-300 p-3">Notary, then apostille</td><td className="border border-gray-300 p-3">Singapore Academy of Law</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Australia</th><td className="border border-gray-300 p-3">Notary, then apostille</td><td className="border border-gray-300 p-3">Department of Foreign Affairs and Trade</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Germany</th><td className="border border-gray-300 p-3">Notary, regional court (Landgericht), then Indian mission</td><td className="border border-gray-300 p-3">Apostille not in force between Germany and India</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Japan</th><td className="border border-gray-300 p-3">Notary, then apostille</td><td className="border border-gray-300 p-3">Ministry of Foreign Affairs</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Netherlands</th><td className="border border-gray-300 p-3">Notary, then apostille</td><td className="border border-gray-300 p-3">District court</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">France</th><td className="border border-gray-300 p-3">Notary, then apostille</td><td className="border border-gray-300 p-3">Regional notary councils, since 1 May 2025</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Canada</th><td className="border border-gray-300 p-3">Notary, then apostille</td><td className="border border-gray-300 p-3">Global Affairs Canada or the province</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">South Korea, Switzerland, Spain, Hong Kong</th><td className="border border-gray-300 p-3">Notary, then apostille</td><td className="border border-gray-300 p-3">The national or cantonal authority</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UAE</th><td className="border border-gray-300 p-3">Notary, foreign ministry attestation, then Indian mission</td><td className="border border-gray-300 p-3">Not in the Apostille Convention</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Mainland China</th><td className="border border-gray-300 p-3">Notary, foreign affairs office, then Indian mission</td><td className="border border-gray-300 p-3">Apostille not accepted between China and India</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The full list of member countries is on the Hague Conference website, linked under Sources. Country detail is in our guides for the <Link href="/usa-to-india/documents-and-apostille" className="text-blue-800 font-semibold hover:underline">USA</Link>, <Link href="/uk-to-india/documents-companies-house-apostille" className="text-blue-800 font-semibold hover:underline">UK</Link>, <Link href="/germany-to-india/documents-handelsregister-apostille" className="text-blue-800 font-semibold hover:underline">Germany</Link>, <Link href="/singapore-to-india/documents-acra-apostille" className="text-blue-800 font-semibold hover:underline">Singapore</Link>, <Link href="/hong-kong-to-india/documents-hong-kong-apostille" className="text-blue-800 font-semibold hover:underline">Hong Kong</Link>, <Link href="/china-to-india/documents-notarisation-legalisation" className="text-blue-800 font-semibold hover:underline">China</Link>, <Link href="/spain-to-india/documents-apostille-and-sworn-translation" className="text-blue-800 font-semibold hover:underline">Spain</Link> and the <Link href="/uae-to-india/documents" className="text-blue-800 font-semibold hover:underline">UAE</Link>.</p>

        <h2 id="translation" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Translation</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Anything not in English needs an English translation. Three rules avoid a second round:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Use a sworn or certified translator, and ask for the translator&apos;s name and stamp.</li>
          <li>Attach the translation before the apostille where your country allows it, so that one apostille covers both.</li>
          <li>Keep names in the same Latin spelling as the passport.</li>
        </ol>

        <h2 id="rejections" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Six reasons a set is sent back</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>The name on the passport differs from the name on the address proof.</li>
          <li>The utility bill for the Indian office is older than two months.</li>
          <li>The board resolution names one signatory, but another person signed.</li>
          <li>The apostille covers the notary&apos;s stamp on the original but not the translation.</li>
          <li>Pages are missing from the articles, or an old version was used.</li>
          <li>Copies were certified by a lawyer who is not a notary, in a country where a notary is required.</li>
        </ol>

        <h2 id="order" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The order that saves time</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Send us scans first. We check names, dates and wording before you pay a notary.</li>
          <li>Sign and notarise everything in one visit.</li>
          <li>Apostille the whole batch together.</li>
          <li>Send scans of the apostilled set by email so filing can start, and courier the originals for the bank.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Allow one to three weeks for this stage. The whole setup then takes 4 to 6 weeks: see <Link href="/how-long-to-set-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">the week-by-week timeline</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Want Your Documents Checked Before You Pay a Notary?"} description={"Send us scans. We check names, dates and wording against Indian rules and tell you what to change."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "apostille", "kyc"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Want Your Documents Checked Before You Pay a Notary?"} description={"Send us scans. We check names, dates and wording against Indian rules and tell you what to change."} />
    </main>
  )
}
