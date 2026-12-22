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

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-gurugram"

const toc = [
  { id: "changed", label: "What changed in 2025 and 2026" },
  { id: "head-office", label: "What an India head office does, and the tax point to watch" },
  { id: "payroll", label: "Payroll in Haryana" },
  { id: "areas", label: "Where to take an office" },
  { id: "move", label: "Moving a company between Delhi and Gurugram" },
  { id: "start", label: "Starting fresh in Gurugram" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Which Registrar of Companies covers Gurugram?", a: "The Registrar for Haryana at Chandigarh, since 16 February 2026. Before that it was the Delhi office." },
  { q: "Is professional tax payable in Gurugram?", a: "No. Haryana does not charge professional tax." },
  { q: "Does a small office in Gurugram need shops registration?", a: "An office with fewer than 20 workers files an online notice within one month of starting. An office with 20 or more registers and gets a certificate." },
  { q: "Can a Delhi company open an office in Gurugram?", a: "Yes. Add it as a place of business, take a Haryana GST registration and follow Haryana labour rules for staff there." },
  { q: "How do I move a registered office from Delhi to Gurugram?", a: "Pass a special resolution, give notice to creditors and get the Regional Director's approval. It takes several months, because the move crosses a state border." },
]

const relatedCards = [
  { title: "Delhi", desc: "Two Registrars and the capital's rules.", href: "/company-registration-in-delhi" },
  { title: "Noida", desc: "Uttar Pradesh rules and larger floors.", href: "/company-registration-in-noida" },
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "Resident director", desc: "For the first year in India.", href: "/resident-director-services-india" },
  { title: "Registered office service", desc: "An address before you lease.", href: "/registered-office-service-india" },
  { title: "Contact us", desc: "Our Delhi and Gurugram offices.", href: "/contact" },
]

export default function CompanyRegistrationInGurugramPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in Gurugram for an India Head Office"}
        description={"Company registration in Gurugram for foreign companies: the Registrar moved to Chandigarh, Haryana shops law changed, no professional tax. How to move."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration in Gurugram" }]} />

      <GuideHero
        eyebrow={"City guide: Gurugram"}
        title={"Company Registration in Gurugram for an India Head Office"}
        updated="22 December 2026"
        answer={<>Gurugram, also called Gurgaon, is where many foreign groups put their India head office. It is close to the Delhi airport but follows Haryana law. Two things changed recently: since February 2026 Haryana companies have their own Registrar at Chandigarh, and since November 2025 the state&apos;s shops law treats offices with fewer than 20 workers more lightly. There is no professional tax. AU Corporate has an office in South City-1.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="changed" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What changed in 2025 and 2026</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Topic</th><th scope="col" className="border border-gray-300 p-3 text-left">Before</th><th scope="col" className="border border-gray-300 p-3 text-left">Now</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registrar</th><td className="border border-gray-300 p-3">One office in Delhi for Delhi and Haryana</td><td className="border border-gray-300 p-3">Registrar for Haryana at Chandigarh, since 16 February 2026</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Office with fewer than 20 workers</th><td className="border border-gray-300 p-3">State shops rules applied more widely</td><td className="border border-gray-300 p-3">Online notice within one month of starting</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Office with 20 or more</th><td className="border border-gray-300 p-3">Registration</td><td className="border border-gray-300 p-3">Online registration, with a certificate</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Daily hours</th><td className="border border-gray-300 p-3">9</td><td className="border border-gray-300 p-3">10, with the week still at 48</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">New staff</th><td className="border border-gray-300 p-3">Letters were good practice</td><td className="border border-gray-300 p-3">Appointment letter and identity card required by the shops law for offices it covers</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Old guides and templates still name the Delhi Registrar. If your company letterhead, auditor&apos;s papers or a draft petition says so, correct it.</p>

        <h2 id="head-office" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What an India head office does, and the tax point to watch</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A Gurugram company often manages sales in India, reports to the region and looks after sister companies. That raises three questions:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Who signs contracts?</strong> If the India head regularly agrees contracts for the parent abroad, the parent itself can become taxable in India. Let the Indian company sign its own contracts, or keep final approval abroad and follow it in practice.</li>
          <li><strong>Who pays for regional work?</strong> If the team also supports Nepal, Sri Lanka or the Gulf, the Indian company should be paid for it.</li>
          <li><strong>Who are the directors?</strong> Senior staff on assignment count as resident only after 182 days in the financial year. Plan a <Link href="/resident-director-services-india" className="text-blue-800 font-semibold hover:underline">resident director</Link> for the first year.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">For staff sent from abroad, see <Link href="/payroll-expat-services" className="text-blue-800 font-semibold hover:underline">payroll and expat services</Link>.</p>

        <h2 id="payroll" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Payroll in Haryana</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Position</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">None. A person who moves from your Mumbai or Bengaluru office stops paying it</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Labour welfare fund</th><td className="border border-gray-300 p-3">A share of monthly wages, 0.2% from the employee, up to a small monthly limit that the state revises each year. The employer pays too</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Provident fund and employee insurance</th><td className="border border-gray-300 p-3">National rules, as everywhere</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The welfare fund limit was raised again for 2026. Update the payroll software each January, because a fixed amount from last year will be wrong.</p>

        <h2 id="areas" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where to take an office</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Cyber City:</strong> the best-known business address, on the Rapid Metro. Parking and rent are the drawbacks.</li>
          <li><strong>Golf Course Road and its extension:</strong> premium towers and smaller head offices.</li>
          <li><strong>Udyog Vihar:</strong> older, cheaper buildings next to Cyber City and the Delhi border. Check the permitted use of the plot.</li>
          <li><strong>Sohna Road and South City:</strong> mid-priced offices near housing.</li>
          <li><strong>Manesar:</strong> car and component plants, about an hour south.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">A floor in a residential house is common for small firms. It may satisfy the Registrar but not the city&apos;s planning rules, so ask before you put up a sign.</p>

        <h2 id="move" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Moving a company between Delhi and Gurugram</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many foreign companies registered at a Delhi address and now work in Gurugram, twenty minutes away. You have two options.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Keep the Delhi registered office</strong> and add Gurugram as a place of business. This is quicker. You need a separate GST registration in Haryana and Haryana labour registrations for staff there.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Move the registered office to Haryana.</strong> This crosses a state border, so it needs:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>a special resolution of shareholders;</li>
          <li>a notice to creditors and in newspapers;</li>
          <li>approval from the Regional Director;</li>
          <li>filing with both Registrars, and Haryana stamp duty where it applies;</li>
          <li>updates to PAN, TAN, GST, bank and RBI records.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Allow several months. Most owners choose the first option until they have another reason to move. Compare <Link href="/company-registration-in-delhi" className="text-blue-800 font-semibold hover:underline">Delhi</Link> and <Link href="/company-registration-in-noida" className="text-blue-800 font-semibold hover:underline">Noida</Link> if you have not registered yet.</p>

        <h2 id="start" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Starting fresh in Gurugram</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Send us the parent&apos;s certificate, the directors&apos; passports and the office papers. We check them before you pay for an apostille, then file the name and <Link href="/company-incorporation-in-india" className="text-blue-800 font-semibold hover:underline">incorporation</Link>. A foreign-owned company usually has its bank account 4 to 6 weeks after the documents are complete. The fee is USD 750 to 1,000, with <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">this list of what is included</Link>.</p>

        <p className="text-gray-600 leading-relaxed mb-4">You can meet us at <strong>4th Floor, G-27, South City-1, Gurugram 122001</strong>. Please <Link href="/free-consultation" className="text-blue-800 font-semibold hover:underline">book a time</Link> first.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Open Your India Head Office in Gurugram"} description={"Meet us in South City-1 or by video. We will check the address, the Registrar and the state rules before you file."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment", "wages"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Haryana Labour Department", href: "https://hrylabour.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Open Your India Head Office in Gurugram"} description={"Meet us in South City-1 or by video. We will check the address, the Registrar and the state rules before you file."} />
    </main>
  )
}
