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

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-pune"

const toc = [
  { id: "one-or-two", label: "One company or two?" },
  { id: "centre", label: "Setting up the engineering centre" },
  { id: "plant", label: "Setting up the plant" },
  { id: "law", label: "Office staff and factory staff follow different laws" },
  { id: "registrar", label: "Registrar and address" },
  { id: "groups", label: "German, Japanese and other engineering groups" },
  { id: "local-help", label: "On the ground in Pune" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Which Registrar covers Pune companies?", a: "The Registrar of Companies at Pune. It is separate from the Mumbai offices." },
  { q: "Can one company run an engineering office and a factory in Pune?", a: "Yes. Keep separate accounts for each, because the parent usually pays a margin for engineering while the plant earns its own profit." },
  { q: "Do I need the factory address to register the company?", a: "No. Register at an office address and add the plant later. Permits for the plant are issued in the company's name." },
  { q: "What is MIDC?", a: "It is the Maharashtra Industrial Development Corporation, the state body that develops industrial areas such as Chakan and Ranjangaon and allots plots." },
  { q: "When must an office in Pune register under the shops law?", a: "With 20 or more workers. A smaller office files a one-time notice instead. Check the national safety code rule as well when you reach ten workers." },
  { q: "Can AU Corporate visit a site in Pune?", a: "Yes, through our associates in Pune, when the work needs a visit. The filings and advice are handled by our team in New Delhi and Gurugram." },
]

const relatedCards = [
  { title: "Manufacturing setup", desc: "Land, approvals, tax and incentives.", href: "/manufacturing-company-setup-in-india" },
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "Joint venture company", desc: "Sharing a plant with a partner.", href: "/joint-venture-company-in-india" },
  { title: "Germany to India", desc: "For German parents.", href: "/germany-to-india" },
  { title: "Chennai", desc: "The other large vehicle cluster.", href: "/company-registration-in-chennai" },
]

export default function CompanyRegistrationInPunePage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in Pune for Engineering and Manufacturing Groups"}
        description={"Company registration in Pune for engineering groups: one company for a design centre and a plant, MIDC land, the shops law, staff thresholds and the steps."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration in Pune" }]} />

      <GuideHero
        eyebrow={"City guide: Pune"}
        title={"Company Registration in Pune for Engineering and Manufacturing Groups"}
        updated="22 December 2026"
        answer={<>Most foreign groups come to Pune to design or make things, and often to do both. One Indian company can run an engineering office in Hinjewadi and a plant in Chakan, but the two follow different labour rules, tax treatment and approvals. Register the company with an office address first, because land, power and factory permits are all applied for in its name. The company and bank account take 4 to 6 weeks.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="one-or-two" className="text-2xl font-bold text-gray-900 mt-12 mb-4">One company or two?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">This is the first real choice in Pune, because so many groups want engineers and a factory.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Question</th><th scope="col" className="border border-gray-300 p-3 text-left">One company for both</th><th scope="col" className="border border-gray-300 p-3 text-left">Two companies</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Yearly compliance</th><td className="border border-gray-300 p-3">One audit, one set of filings</td><td className="border border-gray-300 p-3">Double</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Risk</th><td className="border border-gray-300 p-3">A plant accident or dispute touches the design team</td><td className="border border-gray-300 p-3">Kept apart</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Profit</th><td className="border border-gray-300 p-3">The parent pays a margin on engineering; the plant earns its own profit or loss</td><td className="border border-gray-300 p-3">Clear in each</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Selling one business later</th><td className="border border-gray-300 p-3">Needs a business transfer</td><td className="border border-gray-300 p-3">Sell the shares</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST credits</th><td className="border border-gray-300 p-3">Shared under one state registration</td><td className="border border-gray-300 p-3">Separate</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A small group usually starts with one company and keeps separate accounts for each activity. A group with a joint venture partner in the plant should use two, so that the partner does not share the design work.</p>

        <h2 id="centre" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Setting up the engineering centre</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The Indian team works for the parent and sends an invoice each month, usually at cost plus a margin. Three papers matter:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>A service agreement</strong> that says who owns the drawings and code. In most groups it is the parent.</li>
          <li><strong>Inventions clauses in each employment contract</strong>, so that rights pass from the engineer to the company and on to the parent.</li>
          <li><strong>A transfer pricing file</strong> that supports the margin. See <Link href="/corporate-tax-gst-transfer-pricing" className="text-blue-800 font-semibold hover:underline">corporate tax and transfer pricing</Link>.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Check export controls at home before you share drawings for defence or dual-use parts.</p>

        <h2 id="plant" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Setting up the plant</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Step</th><th scope="col" className="border border-gray-300 p-3 text-left">Who</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Plot</th><td className="border border-gray-300 p-3">MIDC, the state industrial development body, or a private owner</td><td className="border border-gray-300 p-3">MIDC plots come with permitted uses and building deadlines</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Pollution consent</th><td className="border border-gray-300 p-3">Maharashtra Pollution Control Board</td><td className="border border-gray-300 p-3">One consent to build, another to operate</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Building and fire approval</th><td className="border border-gray-300 p-3">MIDC or the local body</td><td className="border border-gray-300 p-3">Before construction</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Factory licence</th><td className="border border-gray-300 p-3">State factory inspectorate</td><td className="border border-gray-300 p-3">Before production</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Power</th><td className="border border-gray-300 p-3">State distribution company</td><td className="border border-gray-300 p-3">Ask for the load early</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Machinery import</th><td className="border border-gray-300 p-3">Customs</td><td className="border border-gray-300 p-3">Importer code first; extra papers for used machines</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Renting a ready shed in Chakan or Ranjangaon can save a year. Ask for the shed&apos;s own approvals, since a missing one becomes your problem. More on tax and approvals in <Link href="/manufacturing-company-setup-in-india" className="text-blue-800 font-semibold hover:underline">manufacturing setup</Link>.</p>

        <h2 id="law" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Office staff and factory staff follow different laws</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The office in Hinjewadi comes under the Maharashtra shops law. The plant comes under factory rules.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Fewer than 20 people in the office:</strong> the 2025 change to the shops law asks for a one-time online notice instead of full registration.</li>
          <li><strong>20 or more:</strong> full registration.</li>
          <li><strong>Hours:</strong> the daily limit rose from 9 to 10 hours, and the week stays at 48.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Guides also report a state circular of April 2026 on registering under the new national safety code at 10 or more workers. The two rules overlap, so check the position on the day your team passes ten. Read more on the <Link href="/new-labour-codes-india-50-percent-wage-rule-gratuity" className="text-blue-800 font-semibold hover:underline">labour codes</Link>.</p>

        <h2 id="registrar" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Registrar and address</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Pune has its own Registrar of Companies, separate from Mumbai. It was not affected by the 2026 split of the Mumbai office. Stamp duty is the same as in Mumbai, because both are in Maharashtra.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">Use it for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hinjewadi, Baner</th><td className="border border-gray-300 p-3">Software and engineering offices in the west</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Kharadi, Viman Nagar</th><td className="border border-gray-300 p-3">Newer offices near the airport</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Magarpatta, Hadapsar</th><td className="border border-gray-300 p-3">Offices with housing close by</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Pimpri-Chinchwad</th><td className="border border-gray-300 p-3">Workshops and tool rooms</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Chakan, Talegaon, Ranjangaon</th><td className="border border-gray-300 p-3">Vehicle, machine and appliance plants</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="groups" className="text-2xl font-bold text-gray-900 mt-12 mb-4">German, Japanese and other engineering groups</h2>
        <p className="text-gray-600 leading-relaxed mb-4">German and Japanese companies are a large part of industrial Pune, so suppliers, interpreters and schools are used to them. The parent&apos;s papers still follow home rules. A German company needs a commercial register extract attested by the Indian mission in Germany; a Japanese one needs its registry certificate with a translation. Start with our guides for <Link href="/germany-to-india" className="text-blue-800 font-semibold hover:underline">Germany</Link>, <Link href="/japan-to-india" className="text-blue-800 font-semibold hover:underline">Japan</Link> and <Link href="/south-korea-to-india" className="text-blue-800 font-semibold hover:underline">South Korea</Link>.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">A practical order</h3>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Register the company at an office address.</li>
          <li>Hire the plant or centre head as the first employee.</li>
          <li>Send share capital for the first year.</li>
          <li>Sign the shed or plot in the company&apos;s name, never the parent&apos;s.</li>
          <li>Apply for permits while the machines are on order.</li>
        </ol>

        <h2 id="local-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">On the ground in Pune</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A plant project needs more visits than an office. We have associates in Pune who can go to a site or a government office when the work calls for it. You still deal with one team, ours, from New Delhi and Gurugram.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Engineering Centre, Plant or Both?"} description={"Tell us what you will design and what you will make in Pune. We will suggest one company or two, and the order of permits."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment", "wages"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Maharashtra Industrial Development Corporation", href: "https://www.midcindia.org/" },
          { label: "Government of Maharashtra", href: "https://www.maharashtra.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Engineering Centre, Plant or Both?"} description={"Tell us what you will design and what you will make in Pune. We will suggest one company or two, and the order of permits."} />
    </main>
  )
}
