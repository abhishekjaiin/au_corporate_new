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

const PAGE_URL = "https://www.theaucorp.com/registered-office-service-india"

const toc = [
  { id: "law", label: "What the law asks" },
  { id: "included", label: "What our service includes" },
  { id: "gst", label: "GST and bank checks at the address" },
  { id: "compare", label: "Four ways to get an address" },
  { id: "state", label: "Choosing the state" },
  { id: "move", label: "Moving to your own office later" },
  { id: "start", label: "How to start" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can I use a virtual office?", a: "Yes, if it is a real address where mail is received, the owner gives written consent, and someone can meet an officer. An address that exists only on paper can lead to penalties and removal from the register." },
  { q: "Does GST accept the same address?", a: "Often, for service businesses that work remotely. The officer can ask for more proof or a visit. Places where you store goods or run a team must be added." },
  { q: "Can I use an employee's home?", a: "It is possible with the owner's written consent and a recent utility bill. We rarely advise it: official notices go to a private home, and you must move the office if the person leaves." },
  { q: "What happens at a physical inspection?", a: "The officer checks that the address exists, that the company name is displayed and that someone can receive documents. The officer may take photos and records the visit." },
  { q: "Can we register the company first and give the office later?", a: "Yes. The form allows an address for letters at the start. The registered office must then be reported within 30 days." },
  { q: "How much does it cost?", a: "A fixed yearly fee, given in writing. It depends on the state and whether GST is needed at the address." },
]

const relatedCards = [
  { title: "Resident director", desc: "The other thing foreign parents often lack.", href: "/resident-director-services-india" },
  { title: "Register a subsidiary", desc: "Address and incorporation in one scope.", href: "/india-subsidiary-registration" },
  { title: "Open a bank account", desc: "How the bank checks the address.", href: "/bank-account-for-indian-subsidiary" },
  { title: "Secretarial compliance", desc: "INC-22 and other Registrar filings.", href: "/secretarial-roc-compliance" },
]

export default function RegisteredOfficeServiceIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Registered Office Address Service in India for Foreign Companies"}
        description={"An Indian registered office for your subsidiary before you lease space: what the law asks, what is included, GST and bank checks, and how to move later."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Registered Office" }]} />

      <GuideHero
        eyebrow={"Registered office"}
        title={"Registered Office Address Service in India for Foreign Companies"}
        updated="22 December 2026"
        answer={<>Every Indian company needs a registered office in India within 30 days of incorporation. If you have no premises yet, AU Corporate provides the address, the owner&apos;s papers for the incorporation form and mail handling, for a fixed yearly fee agreed in writing. Your company can start, hire remotely and move to its own office later.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="law" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the law asks</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Section 12 of the Companies Act, 2013 sets the rules:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>A registered office must exist within 30 days of incorporation and at all times after that. It must be able to receive and acknowledge letters and notices.</li>
          <li>The company must show its name, address and company number at the office and on its letterheads and invoices.</li>
          <li>A change of address is reported within 30 days on Form INC-22.</li>
          <li>The Registrar may inspect the address. If the company is not found there, the Registrar can start removing it from the register.</li>
          <li>The penalty is ₹1,000 a day, up to ₹1 lakh, for the company and for each officer in default.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">So the address must be real. A mailbox that nobody answers is a risk to the company itself.</p>

        <h2 id="included" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What our service includes</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Included</th><th scope="col" className="border border-gray-300 p-3 text-left">Not included</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A physical address in India for the Companies Act</th><td className="border border-gray-300 p-3">Desks or meeting rooms for your staff</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Owner&apos;s no-objection letter and utility bill for the forms</th><td className="border border-gray-300 p-3">Storage of goods</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Name display at the address</th><td className="border border-gray-300 p-3">A factory, shop or trade licence address</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Receiving letters from the Registrar, tax office and bank, scanned to you</th><td className="border border-gray-300 p-3">Replies to notices, which are quoted separately</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Someone present if an officer visits</th><td className="border border-gray-300 p-3">GST registration, unless agreed for your type of business</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Papers for the bank&apos;s address check</th><td className="border border-gray-300 p-3">A second address in another state</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The fee is yearly and fixed in writing before you start. It depends on the state and on whether you also need GST at the address.</p>

        <h2 id="gst" className="text-2xl font-bold text-gray-900 mt-12 mb-4">GST and bank checks at the address</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><strong>Bank.</strong> The bank records the registered office and the main place of business. An officer may visit or call. We receive them and confirm the company&apos;s details.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>GST.</strong> GST asks where the business is carried on. A registered address can be used when work is done remotely and the papers support it. The GST officer can ask for a visit, photos or more proof. If you hold goods, meet customers or run a team from somewhere else, that place must be on the registration too. Tell us how you will operate, and we will say whether one address is enough.</p>

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Four ways to get an address</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Option</th><th scope="col" className="border border-gray-300 p-3 text-left">Good for</th><th scope="col" className="border border-gray-300 p-3 text-left">Watch for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Our registered office service</th><td className="border border-gray-300 p-3">Parents with no premises yet</td><td className="border border-gray-300 p-3">Not a workplace for staff</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Co-working space</th><td className="border border-gray-300 p-3">Small team that wants desks</td><td className="border border-gray-300 p-3">Ask if the operator gives a no-objection letter and utility bill for company registration</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Your own lease</th><td className="border border-gray-300 p-3">Teams that know their city</td><td className="border border-gray-300 p-3">A lease is hard to sign before the company exists</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A director&apos;s or employee&apos;s home</th><td className="border border-gray-300 p-3">Very small companies</td><td className="border border-gray-300 p-3">Owner&apos;s consent; housing society rules; official mail goes to a private home</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="state" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Choosing the state</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The registered office decides which Registrar you file with, the stamp duty on your share capital and which state&apos;s rules apply. Moving within one city is easy. Moving to another state needs approval and takes months. Choose the state where you expect to hire or sell. City notes: <Link href="/company-registration-in-bengaluru" className="text-blue-800 font-semibold hover:underline">Bengaluru</Link>, <Link href="/company-registration-in-gurugram" className="text-blue-800 font-semibold hover:underline">Gurugram</Link>, <Link href="/company-registration-in-mumbai" className="text-blue-800 font-semibold hover:underline">Mumbai</Link>, <Link href="/company-registration-in-pune" className="text-blue-800 font-semibold hover:underline">Pune</Link>.</p>

        <h2 id="move" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Moving to your own office later</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Move</th><th scope="col" className="border border-gray-300 p-3 text-left">What is needed</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Same city</th><td className="border border-gray-300 p-3">Board resolution, then INC-22 within 30 days</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Another city, same state, same Registrar</th><td className="border border-gray-300 p-3">Special resolution, then INC-22</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Same state, different Registrar</th><td className="border border-gray-300 p-3">Special resolution and approval of the Regional Director</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Another state</th><td className="border border-gray-300 p-3">Special resolution, notice to creditors, Regional Director&apos;s approval and a change to the memorandum</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">After any move, update the bank, GST, PAN and TAN, provident fund and your invoices.</p>

        <h2 id="start" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to start</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Tell us the state you prefer and what the company will do.</li>
          <li>We confirm that the address suits your activity and send a written fee.</li>
          <li>We prepare the no-objection letter and address proof for the incorporation form.</li>
          <li>After incorporation we put up the name display and begin mail handling.</li>
        </ol>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Need an Address in India?"} description={"Tell us the state and what your company will do. We will confirm the address and the yearly fee in writing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "cgst", "kyc"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Need an Address in India?"} description={"Tell us the state and what your company will do. We will confirm the address and the yearly fee in writing."} />
    </main>
  )
}
