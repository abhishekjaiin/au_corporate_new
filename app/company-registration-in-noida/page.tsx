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

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-noida"

const toc = [
  { id: "why", label: "Why companies choose Noida" },
  { id: "registrar", label: "The Registrar moved closer" },
  { id: "rules", label: "Uttar Pradesh rules for your company" },
  { id: "areas", label: "Where to set up" },
  { id: "compare", label: "Noida, Gurugram or Delhi?" },
  { id: "steps", label: "Steps and time" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Which Registrar covers Noida companies?", a: "The Registrar at Noida, which has covered western Uttar Pradesh since February 2026. Before that it was Kanpur." },
  { q: "Is professional tax payable in Noida?", a: "No. Uttar Pradesh does not charge it." },
  { q: "Does a Noida company follow Delhi rules?", a: "No. Noida is in Uttar Pradesh, so state labour rules, stamp duty and GST registration are those of Uttar Pradesh." },
  { q: "Can a foreign company set up a factory in Greater Noida?", a: "Yes. Manufacturing is open to 100% foreign ownership in most products. The unit also needs land, building, fire and pollution approvals." },
  { q: "Can our bank account be in Delhi?", a: "Yes. The bank branch does not have to be in the same state as the registered office." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "Manufacturing setup", desc: "Factory approvals and incentives.", href: "/manufacturing-company-setup-in-india" },
  { title: "GCC setup", desc: "For larger technology teams.", href: "/gcc-setup-india" },
  { title: "Delhi", desc: "The capital, with two Registrars.", href: "/company-registration-in-delhi" },
  { title: "Gurugram", desc: "Haryana rules and offices.", href: "/company-registration-in-gurugram" },
]

export default function CompanyRegistrationInNoidaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in Noida for Technology and Electronics Companies"}
        description={"Company registration in Noida and Greater Noida: the new Noida Registrar, Uttar Pradesh stamp duty and labour rules, office areas, and Noida or Gurugram."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration in Noida" }]} />

      <GuideHero
        eyebrow={"City guide: Noida"}
        title={"Company Registration in Noida for Technology and Electronics Companies"}
        updated="22 December 2026"
        answer={<>A company in Noida is registered online like any Indian company, but it follows Uttar Pradesh rules, not Delhi rules. Since February 2026 western Uttar Pradesh has its own Registrar at Noida. There is no professional tax. Noida suits large technology teams, electronics makers and support centres that want Delhi&apos;s talent at lower rent.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="why" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why companies choose Noida</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Space.</strong> Large office floors along the Noida-Greater Noida Expressway cost less than similar space in Gurugram.</li>
          <li><strong>Electronics.</strong> Mobile phones, displays and components are made in and around Noida and Greater Noida, so suppliers are close.</li>
          <li><strong>Talent.</strong> Engineering colleges and good metro links bring staff from Delhi, Ghaziabad and Faridabad.</li>
          <li><strong>Planned plots.</strong> Development authorities allot industrial land. The lease terms need a careful read.</li>
        </ul>

        <h2 id="registrar" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The Registrar moved closer</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Until February 2026 all of Uttar Pradesh was handled from Kanpur. A second office at Noida now covers the western districts, including Gautam Buddha Nagar, where Noida and Greater Noida are, and Ghaziabad, Meerut and Agra. An older company should check the office shown on the Ministry&apos;s portal before it files an application or answers a letter.</p>

        <h2 id="rules" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Uttar Pradesh rules for your company</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Rule</th><th scope="col" className="border border-gray-300 p-3 text-left">Position in Noida</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Stamp duty</th><td className="border border-gray-300 p-3">Uttar Pradesh rates on the incorporation papers, different from Delhi</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shops registration</th><td className="border border-gray-300 p-3">The Uttar Pradesh shops and commercial establishments law of 1962; whether you must register depends on headcount</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">Not charged</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Labour welfare fund</th><td className="border border-gray-300 p-3">Not usually collected from private offices; we confirm for your activity</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Factory rules</th><td className="border border-gray-300 p-3">A manufacturing unit needs state approvals before it starts</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A common mistake is to register staff in Noida under Delhi rules because the head office is in Delhi. The place of work decides.</p>

        <h2 id="areas" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where to set up</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">Used for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sectors 16, 18 and 62</th><td className="border border-gray-300 p-3">Offices near the metro</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sectors 125 to 142, on the Expressway</th><td className="border border-gray-300 p-3">Large technology and service campuses</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sectors 57 to 65</th><td className="border border-gray-300 p-3">Mixed offices and light industry</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Greater Noida and Ecotech zones</th><td className="border border-gray-300 p-3">Electronics and other factories</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Yamuna Expressway area</th><td className="border border-gray-300 p-3">New industrial plots near the airport at Jewar</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Before you use an address, check the use that the authority allows for the plot. An industrial plot may not be approved for a call centre, and the owner&apos;s no-objection letter does not change that.</p>

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Noida, Gurugram or Delhi?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Noida</th><th scope="col" className="border border-gray-300 p-3 text-left"><Link href="/company-registration-in-gurugram" className="text-blue-800 font-semibold hover:underline">Gurugram</Link></th><th scope="col" className="border border-gray-300 p-3 text-left"><Link href="/company-registration-in-delhi" className="text-blue-800 font-semibold hover:underline">Delhi</Link></th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">State rules</th><td className="border border-gray-300 p-3">Uttar Pradesh</td><td className="border border-gray-300 p-3">Haryana</td><td className="border border-gray-300 p-3">Delhi</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registrar</th><td className="border border-gray-300 p-3">Noida</td><td className="border border-gray-300 p-3">Chandigarh</td><td className="border border-gray-300 p-3">Delhi-I or Delhi-II</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">No</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Rent for large floors</th><td className="border border-gray-300 p-3">Lower</td><td className="border border-gray-300 p-3">Higher</td><td className="border border-gray-300 p-3">Highest in the centre</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Best for</th><td className="border border-gray-300 p-3">Technology teams, electronics</td><td className="border border-gray-300 p-3">Head offices, consulting</td><td className="border border-gray-300 p-3">Government-facing work</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Steps and time</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Choose the address first. The state in the form fixes the stamp duty and the Registrar.</li>
          <li>Reserve the name and file SPICe+.</li>
          <li>Open the bank account. The branch can be in Delhi.</li>
          <li>Register for GST in Uttar Pradesh and for provident fund when you hire.</li>
          <li>In the first months, the company files <Link href="/company-incorporation-in-india" className="text-blue-800 font-semibold hover:underline">INC-20A</Link> within 180 days and reports foreign-held shares in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> within 30 days of issue.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Allow 4 to 6 weeks for a foreign-owned company. If you will import parts, apply for the importer code as soon as the bank account opens. See <Link href="/business-setup-in-india" className="text-blue-800 font-semibold hover:underline">business setup in India</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Set Up a Company in Noida"} description={"Tell us your team size and activity. We will check the address, the state rules and the Registrar before you file."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Invest UP", href: "https://invest.up.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Set Up a Company in Noida"} description={"Tell us your team size and activity. We will check the address, the state rules and the Registrar before you file."} />
    </main>
  )
}
