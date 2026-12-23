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

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-chennai"

const toc = [
  { id: "why", label: "What Chennai is good at" },
  { id: "rules", label: "Tamil Nadu rules that differ" },
  { id: "factory", label: "If you are building a factory" },
  { id: "areas", label: "Choosing an address" },
  { id: "steps", label: "Steps and time" },
  { id: "local-help", label: "Local work in Chennai" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How often is professional tax paid in Chennai?", a: "Every half-year, to the local body. Most other states that charge it collect it monthly." },
  { q: "Which Registrar covers Chennai companies?", a: "The Registrar of Companies, Chennai. Coimbatore handles the western districts of Tamil Nadu." },
  { q: "Can a foreign company own 100% of a factory in Chennai?", a: "Yes. Manufacturing is open to 100% foreign ownership in most products without prior approval." },
  { q: "Do I need the factory address to register the company?", a: "No. Register at an office address and add the factory to your GST and other registrations later." },
  { q: "Is there a yearly labour welfare fund payment in Tamil Nadu?", a: "Yes, a small amount from employer and employee, due by 31 January." },
  { q: "Does AU Corporate have anyone in Chennai?", a: "Yes. We have associates in Chennai who carry out local work when needed. Our own offices are in New Delhi and Gurugram." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "Manufacturing setup", desc: "Approvals, tax and incentives.", href: "/manufacturing-company-setup-in-india" },
  { title: "South Korea to India", desc: "For Korean parents.", href: "/south-korea-to-india" },
  { title: "Business setup in India", desc: "Registrations after the certificate.", href: "/business-setup-in-india" },
  { title: "Bengaluru", desc: "The nearest large technology city.", href: "/company-registration-in-bengaluru" },
]

export default function CompanyRegistrationInChennaiPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in Chennai for Manufacturing and Engineering Companies"}
        description={"Company registration in Chennai for foreign companies: half-yearly professional tax, Tamil Nadu labour rules, factory areas, port access and the timeline."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration in Chennai" }]} />

      <GuideHero
        eyebrow={"City guide: Chennai"}
        title={"Company Registration in Chennai for Manufacturing and Engineering Companies"}
        updated="22 December 2026"
        answer={<>A company in Chennai is registered online with the Registrar of Companies, Chennai. Tamil Nadu rules then apply: professional tax is paid to the local body every half-year, not every month, and a labour welfare fund payment is due each January. Chennai is the usual choice for car parts, electronics, heavy engineering and exports by sea, and it also has a large software sector.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="why" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What Chennai is good at</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Cars and components.</strong> Vehicle makers and their suppliers sit around Sriperumbudur, Oragadam and Maraimalai Nagar.</li>
          <li><strong>Electronics.</strong> Phone and component plants west of the city have drawn Asian suppliers.</li>
          <li><strong>Ports.</strong> Chennai, Ennore and Kattupalli give importers and exporters a choice.</li>
          <li><strong>Software and support.</strong> The Old Mahabalipuram Road corridor holds technology firms and global centres.</li>
          <li><strong>Foreign communities.</strong> Japanese, Korean and German companies have been here for decades. See our guides for <Link href="/japan-to-india" className="text-blue-800 font-semibold hover:underline">Japan</Link>, <Link href="/south-korea-to-india" className="text-blue-800 font-semibold hover:underline">South Korea</Link> and <Link href="/germany-to-india" className="text-blue-800 font-semibold hover:underline">Germany</Link>.</li>
        </ul>

        <h2 id="rules" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tamil Nadu rules that differ</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Rule</th><th scope="col" className="border border-gray-300 p-3 text-left">Position in Tamil Nadu</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Registrar</th><td className="border border-gray-300 p-3">Chennai. Companies in the western districts come under Coimbatore</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">Charged by the city or local body, every half-year</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Labour welfare fund</th><td className="border border-gray-300 p-3">A yearly amount from employer and employee, due by 31 January</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shops registration</th><td className="border border-gray-300 p-3">Tamil Nadu Shops and Establishments Act, 1947; whether you register or only send notice depends on headcount</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Stamp duty</th><td className="border border-gray-300 p-3">Tamil Nadu rates on the incorporation papers</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Payroll teams used to other states often miss the half-yearly professional tax, because it does not appear in the monthly run. Put it in the calendar when you hire the first person.</p>

        <h2 id="factory" className="text-2xl font-bold text-gray-900 mt-12 mb-4">If you are building a factory</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Register the company first. Land, power and approvals are all applied for in its name.</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Land.</strong> The state industrial body, SIPCOT, leases plots in its parks. Private land needs a check of title and permitted use.</li>
          <li><strong>Approvals.</strong> Building plan, factory licence, fire, pollution consent and power. The state investment agency, Guidance Tamil Nadu, helps larger projects through one window.</li>
          <li><strong>Machinery.</strong> Get the importer code before you order. Used machines need extra papers.</li>
          <li><strong>Capital.</strong> Money for land and machines should come in as share capital or a loan that meets RBI rules.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Read <Link href="/manufacturing-company-setup-in-india" className="text-blue-800 font-semibold hover:underline">manufacturing company setup</Link> for tax and incentives.</p>

        <h2 id="areas" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Choosing an address</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Area</th><th scope="col" className="border border-gray-300 p-3 text-left">Used for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Guindy and Mount Road</th><td className="border border-gray-300 p-3">Central offices and head offices</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Taramani, Perungudi and Sholinganallur (OMR)</th><td className="border border-gray-300 p-3">Software and global centres</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Ambattur</th><td className="border border-gray-300 p-3">Light industry and older technology parks</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sriperumbudur and Oragadam</th><td className="border border-gray-300 p-3">Cars and electronics</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Many manufacturers register the company at a city office and add the factory later as another place of business. That is quicker than waiting for the factory&apos;s papers.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Steps and time</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Confirm the state and the address.</li>
          <li>Apostille the parent&apos;s papers. Add time for translation from Japan and Korea. German papers need the Indian mission instead of an apostille, plus translation.</li>
          <li>File the name and SPICe+; receive the certificate, PAN and TAN.</li>
          <li>Open the bank account and send the capital.</li>
          <li>Get GST, the importer code and state labour registrations.</li>
          <li>In the first months, the company files <Link href="/company-incorporation-in-india" className="text-blue-800 font-semibold hover:underline">INC-20A</Link> within 180 days and reports foreign-held shares in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> within 30 days of issue.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">The company and bank account take about 4 to 6 weeks. A factory takes many months, so do not wait for land before you register.</p>

        <h2 id="local-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Local work in Chennai</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Factory land, local body offices and the port can all call for a person who is there. We have associates in Chennai for those jobs. Our team in New Delhi and Gurugram plans the work, files the forms and answers your questions.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Set Up a Company in Chennai"} description={"Tell us if you plan an office or a factory. We will map the company, land and state steps in order."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Guidance Tamil Nadu", href: "https://investingintamilnadu.com/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Set Up a Company in Chennai"} description={"Tell us if you plan an office or a factory. We will map the company, land and state steps in order."} />
    </main>
  )
}
