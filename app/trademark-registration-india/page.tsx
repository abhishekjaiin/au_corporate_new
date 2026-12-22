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

const PAGE_URL = "https://www.theaucorp.com/trademark-registration-india"

const toc = [
  { id: "why", label: "Why file before you enter India" },
  { id: "route", label: "Direct filing or the Madrid system?" },
  { id: "fee", label: "Official fees: an example" },
  { id: "steps", label: "From search to certificate" },
  { id: "owner", label: "Who should own the mark, parent or subsidiary?" },
  { id: "keep", label: "Keeping the mark alive" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can a foreign company register a trademark in India?", a: "Yes, without an Indian company. It needs an address for service in India, which a trademark agent or attorney provides." },
  { q: "How much does trademark registration cost in India?", a: "The official online fee is ₹9,000 for each class for a company, and ₹4,500 for individuals, recognised startups and small enterprises. Agent fees are extra." },
  { q: "How long does trademark registration take in India?", a: "Often 8 to 18 months without objections or opposition. Protection runs from the date of filing." },
  { q: "Does company registration protect our name?", a: "No. It only stops another company with the same name on the company register. A trademark protects the name in the market." },
  { q: "How long is a trademark valid?", a: "Ten years from the filing date. You can renew it every ten years, without limit." },
  { q: "Can we use the ® symbol before registration?", a: "No. Using ® in India before the mark is registered there is an offence. Use ™ until then." },
]

const relatedCards = [
  { title: "Company name check", desc: "How the Ministry tests names.", href: "/company-name-registration-india" },
  { title: "India entry strategy", desc: "Decisions to make before you register.", href: "/india-entry-strategy" },
  { title: "IP ownership for Indian teams", desc: "Who owns code and designs.", href: "/usa-to-india/ip-ownership-and-copyright-assignment-for-indian-teams" },
  { title: "Withholding tax on royalties", desc: "Rates by country.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Business setup in India", desc: "Licences and registrations.", href: "/business-setup-in-india" },
  { title: "Joint venture company", desc: "Keep the brand if partners split.", href: "/joint-venture-company-in-india" },
]

export default function TrademarkRegistrationIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Trademark Registration in India for Foreign Companies"}
        description={"Protect your brand in India: file directly or through Madrid, official fees per class, steps, timeline, who in the group should own it and when to use ®."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Trademark Registration" }]} />

      <GuideHero
        eyebrow={"Trademark registration"}
        title={"Trademark Registration in India for Foreign Companies"}
        updated="22 December 2026"
        answer={<>A foreign company can register its trademark in India without having a company there. You can file directly with the Indian registry through an agent, or name India in an international application under the Madrid system. The official online fee is ₹9,000 for each mark in each class. After examination the mark is published, and others have four months to object. Protection lasts 10 years and can be renewed without limit. File before you register a company or announce your launch.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="why" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why file before you enter India</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>A registration at home gives no protection in India.</strong> Rights stop at the border.</li>
          <li><strong>Someone else may file first.</strong> A distributor or a stranger can apply for your name, and it takes time and money to remove them.</li>
          <li><strong>It affects your company name.</strong> The Ministry can refuse a <Link href="/company-name-registration-india" className="text-blue-800 font-semibold hover:underline">company name</Link> that matches a registered trademark, unless the owner agrees. If the owner is your parent, a letter solves it.</li>
          <li><strong>Marketplaces and customs ask for it</strong> when you want copies taken down or stopped.</li>
        </ul>

        <h2 id="route" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Direct filing or the Madrid system?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Question</th><th scope="col" className="border border-gray-300 p-3 text-left">File directly in India</th><th scope="col" className="border border-gray-300 p-3 text-left">Name India through Madrid</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Starting point</th><td className="border border-gray-300 p-3">None needed</td><td className="border border-gray-300 p-3">A mark or application in your home country</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Good when</th><td className="border border-gray-300 p-3">India is the main market, or you need a custom list of goods</td><td className="border border-gray-300 p-3">You are filing in many countries at once</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">If the home mark falls in the first five years</th><td className="border border-gray-300 p-3">India is not affected</td><td className="border border-gray-300 p-3">The Indian part can fall with it</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Local agent</th><td className="border border-gray-300 p-3">Needed from the start</td><td className="border border-gray-300 p-3">Needed only if India objects</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Fee</th><td className="border border-gray-300 p-3">Per class, in rupees</td><td className="border border-gray-300 p-3">Set by the international office, in Swiss francs</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Decision time</th><td className="border border-gray-300 p-3">Often faster to respond</td><td className="border border-gray-300 p-3">India has 18 months to raise an objection</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If you filed at home in the last six months, claim that date in India. This priority can beat someone who applied in between.</p>

        <h2 id="fee" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Official fees: an example</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Online fee per class</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">New application, company</th><td className="border border-gray-300 p-3">₹9,000</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">New application, individual, recognised startup or small enterprise</th><td className="border border-gray-300 p-3">₹4,500</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Renewal for 10 years, filed on time</th><td className="border border-gray-300 p-3">₹9,000</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A brand name in two classes, say software (class 9) and software services (class 42), costs 2 × ₹9,000 = <strong>₹18,000</strong>. A name and a separate logo in both classes costs ₹36,000. Agent fees are extra. If the budget is small, file the plain word first. It covers every style of writing.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From search to certificate</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Search</strong> the Indian register for the same and similar names, in every class that matters.</li>
          <li><strong>Choose classes</strong> for what you sell now and plan to sell within a few years.</li>
          <li><strong>File Form TM-A</strong> with the applicant&apos;s details, a power of attorney and, if the mark is in use, proof of the first date of use in India.</li>
          <li><strong>Examination.</strong> If the registry objects, reply within one month of receiving the report. A hearing may follow.</li>
          <li><strong>Publication</strong> in the Trade Marks Journal.</li>
          <li><strong>Four months</strong> for others to oppose.</li>
          <li><strong>Certificate.</strong> Protection counts from the filing date.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">A smooth case often takes 8 to 18 months. An opposition can add years. You can use ™ from the start. Use ® only after registration in India; using it earlier is an offence.</p>

        <h2 id="owner" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who should own the mark, parent or subsidiary?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Owner</th><th scope="col" className="border border-gray-300 p-3 text-left">Effect</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign parent (usual choice)</th><td className="border border-gray-300 p-3">The brand stays safe if the subsidiary is sold or closed. A licence to the subsidiary is needed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Indian subsidiary</th><td className="border border-gray-300 p-3">Simple, but moving it out later is taxable and needs a valuation</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If the parent owns it, sign a short licence with quality control. A royalty is optional. If you charge one, it bears <Link href="/india-withholding-tax-dtaa-rates" className="text-blue-800 font-semibold hover:underline">withholding tax</Link> and GST, and the rate must be at arm&apos;s length.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Do not let a local director or distributor file in their own name &quot;to save time&quot;. This is the most common way brands get lost.</p>

        <h2 id="keep" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Keeping the mark alive</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Use it.</strong> A mark not used for five years after registration can be cancelled at someone&apos;s request.</li>
          <li><strong>Watch the journal</strong> and oppose copies within four months.</li>
          <li><strong>Renew</strong> every 10 years.</li>
          <li><strong>Record changes</strong> of owner, name and address.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">A trademark protects names and logos. Code and designs need <Link href="/usa-to-india/ip-ownership-and-copyright-assignment-for-indian-teams" className="text-blue-800 font-semibold hover:underline">written assignments from staff and contractors</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Planning to Bring Your Brand to India?"} description={"Send us the name, the logo and what you will sell. We will tell you how it fits with your company name and what to file first."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources sources={[
          { label: "IP India: trademark forms and fees", href: "https://www.ipindia.gov.in/pages/trade-marks/learn/forms-and-official-fees" },
          { label: "WIPO Madrid System", href: "https://www.wipo.int/madrid/en/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Planning to Bring Your Brand to India?"} description={"Send us the name, the logo and what you will sell. We will tell you how it fits with your company name and what to file first."} />
    </main>
  )
}
