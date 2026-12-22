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

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-hyderabad"

const toc = [
  { id: "sectors", label: "What brings foreign companies here" },
  { id: "payroll", label: "Telangana rules start with the first salary" },
  { id: "approval", label: "State approvals for factories and labs" },
  { id: "areas", label: "Choosing an address" },
  { id: "steps", label: "Steps and time" },
  { id: "compare", label: "Hyderabad or Bengaluru?" },
  { id: "local-help", label: "Who does the local work?" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is professional tax payable in Hyderabad?", a: "Yes. Telangana charges up to ₹200 a month per employee, taken from salary, and the company registers as an employer." },
  { q: "Can a foreign company own 100% of a company in Hyderabad?", a: "Yes, in most sectors. Some defence work and investment in existing drug companies have limits or need approval." },
  { q: "What is TG-iPASS?", a: "It is the state's single-window system for industrial approvals. Factories and labs use it. Ordinary offices do not." },
  { q: "How long does it take to register a company in Hyderabad?", a: "About 4 to 6 weeks from complete documents for a foreign-owned company, including the bank account." },
  { q: "Can AU Corporate register a company in Hyderabad from Delhi?", a: "Yes. Filing is online. We have associates in Hyderabad for anything that needs a visit." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "GCC setup", desc: "Entity, pricing and payroll for a team.", href: "/gcc-setup-india" },
  { title: "Bengaluru", desc: "Karnataka rules and offices.", href: "/company-registration-in-bengaluru" },
  { title: "Payroll services", desc: "Salary, provident fund and professional tax.", href: "/payroll-expat-services" },
  { title: "Cost of hiring", desc: "What an employee costs.", href: "/cost-of-hiring-employees-in-india" },
]

export default function CompanyRegistrationInHyderabadPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in Hyderabad for Life Sciences and Technology"}
        description={"Company registration in Hyderabad for foreign companies: Telangana professional tax and shops law, HITEC City and Genome Valley, approvals and timeline."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration in Hyderabad" }]} />

      <GuideHero
        eyebrow={"City guide: Hyderabad"}
        title={"Company Registration in Hyderabad for Life Sciences and Technology"}
        updated="22 December 2026"
        answer={<>You register a company in Hyderabad online with the Registrar of Companies there. After that, Telangana rules apply: professional tax on salaries, registration under the state shops law within 30 days of starting, and a labour welfare fund for larger teams. The city is strong in drug research, medical technology and large technology centres, so many foreign owners arrive with a team plan rather than a sales plan.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="sectors" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What brings foreign companies here</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Sector</th><th scope="col" className="border border-gray-300 p-3 text-left">Where</th><th scope="col" className="border border-gray-300 p-3 text-left">What to plan early</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Pharmaceuticals and biotech</th><td className="border border-gray-300 p-3">Genome Valley, in the north</td><td className="border border-gray-300 p-3">Drug and lab licences; biosafety approvals; import of samples</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technology and global centres</th><td className="border border-gray-300 p-3">HITEC City, Gachibowli, Financial District</td><td className="border border-gray-300 p-3">Office lease, transfer pricing with the parent</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Aerospace and defence</th><td className="border border-gray-300 p-3">South, towards the airport</td><td className="border border-gray-300 p-3">Industrial licence; sector limits on foreign ownership</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Medical devices</th><td className="border border-gray-300 p-3">Sultanpur device park</td><td className="border border-gray-300 p-3">Device licence before sale</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A research company often signs a contract with its parent and earns a fixed margin on cost. The agreement should say that the parent owns the results. See <Link href="/gcc-setup-india" className="text-blue-800 font-semibold hover:underline">GCC setup</Link>.</p>

        <h2 id="payroll" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Telangana rules start with the first salary</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Unlike Delhi, Haryana and Uttar Pradesh, Telangana charges professional tax.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Rule</th><th scope="col" className="border border-gray-300 p-3 text-left">Position in Telangana</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">₹150 a month for salaries of ₹15,001 to ₹20,000, and ₹200 a month above that, taken from salary and paid each month. The company also registers itself</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shops registration</th><td className="border border-gray-300 p-3">Telangana Shops and Establishments Act, 1988; within 30 days of starting work</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Labour welfare fund</th><td className="border border-gray-300 p-3">A small yearly amount from employer and employee, once the team passes the state limit</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Stamp duty</th><td className="border border-gray-300 p-3">Telangana rates on the incorporation papers</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Technology companies often get relief from some shops-law limits, such as opening hours, if they meet conditions on safety and transport for night staff. Check the current notification before you plan shifts.</p>

        <h2 id="approval" className="text-2xl font-bold text-gray-900 mt-12 mb-4">State approvals for factories and labs</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Telangana runs a single-window system, TG-iPASS, for industrial approvals such as building, fire, power and pollution consent. You register the company first, because the application is made in the company&apos;s name. Pure office businesses do not need it.</p>

        <h2 id="areas" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Choosing an address</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>HITEC City and Madhapur:</strong> the original technology district, close to the metro.</li>
          <li><strong>Gachibowli, Nanakramguda and the Financial District:</strong> new towers used by global centres.</li>
          <li><strong>Banjara Hills and Begumpet:</strong> smaller offices and professional firms.</li>
          <li><strong>Genome Valley, Shamirpet:</strong> labs and research parks.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">A co-working space in HITEC City is a common first address. Ask for the full set of papers: agreement, utility bill and no-objection letter in the space owner&apos;s name.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Steps and time</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Confirm the activity. Drug manufacturing in an existing plant and some defence work have limits or conditions on foreign ownership.</li>
          <li>Apostille the parent&apos;s papers and reserve the name.</li>
          <li>File SPICe+ and receive the certificate, PAN and TAN.</li>
          <li>Open the bank account and send the capital.</li>
          <li>Register for professional tax and under the shops law.</li>
          <li>In the first months, the company files <Link href="/company-incorporation-in-india" className="text-blue-800 font-semibold hover:underline">INC-20A</Link> within 180 days and reports foreign-held shares in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> within 30 days of issue.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Allow 4 to 6 weeks for the company and account. Lab and factory approvals take longer and run in parallel.</p>

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Hyderabad or Bengaluru?</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><Link href="/company-registration-in-bengaluru" className="text-blue-800 font-semibold hover:underline">Bengaluru</Link> has the deepest pool of product engineers and the most start-ups. Hyderabad has newer large offices, strong life sciences and, in general, easier commuting near the western office districts. Both states charge professional tax. If you need fewer than 30 people, let the first senior hire&apos;s home city decide.</p>

        <h2 id="local-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who does the local work?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">We prepare and file everything from New Delhi and Gurugram. Our associates in Hyderabad step in when a state office, a landlord or a bank wants to meet someone in person.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Set Up a Company in Hyderabad"} description={"Tell us your activity and first hires. We will list the company, state and sector registrations you need."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Government of Telangana", href: "https://www.telangana.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Set Up a Company in Hyderabad"} description={"Tell us your activity and first hires. We will list the company, state and sector registrations you need."} />
    </main>
  )
}
