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

const PAGE_URL = "https://www.theaucorp.com/nominee-shareholder-india"

const toc = [
  { id: "why", label: "Why two shareholders are needed" },
  { id: "who", label: "Who can be the nominee" },
  { id: "forms", label: "The three forms" },
  { id: "deed", label: "What to put in the nominee agreement" },
  { id: "rbi", label: "The share in RBI and tax records" },
  { id: "change", label: "Changing the nominee" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is a nominee legal?", a: "Yes. The Companies Act allows one person to hold a share for another, if both declare it and the company files the declaration." },
  { q: "Does the nominee have rights?", a: "On paper, yes: the name is in the register. By declaration and agreement, the nominee votes as told and passes any money to the parent." },
  { q: "Must the nominee live in India?", a: "No. The nominee can live anywhere. The 182-day rule applies to a director, not to a shareholder." },
  { q: "Can one person be both director and nominee?", a: "Yes. The same person can be a director and hold the nominee share." },
  { q: "Does the nominee affect 100% ownership?", a: "No. With the declarations in place, the company is still treated as wholly owned by the parent." },
  { q: "What if we forgot MGT-6?", a: "File it with the additional fee. Collect fresh MGT-4 and MGT-5 declarations if the originals are missing." },
]

const relatedCards = [
  { title: "100% foreign ownership", desc: "Sectors, limits and conditions.", href: "/can-a-foreign-company-own-100-percent-of-an-indian-company" },
  { title: "Resident director", desc: "The other local requirement.", href: "/resident-director-services-india" },
  { title: "Documents checklist", desc: "What the nominee must provide.", href: "/documents-required-to-register-subsidiary-in-india" },
  { title: "Secretarial compliance", desc: "Registers, forms and meetings.", href: "/secretarial-roc-compliance" },
  { title: "Demat of shares", desc: "The nominee needs an account too.", href: "/demat-shares-indian-subsidiary" },
]

export default function NomineeShareholderIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Nominee Shareholder for a Wholly Owned Subsidiary in India"}
        description={"An Indian private company needs two shareholders. How a nominee holds one share for the foreign parent: who can do it, Forms MGT-4, 5 and 6, and risks."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Nominee Shareholder" }]} />

      <GuideHero
        eyebrow={"Second shareholder"}
        title={"Nominee Shareholder for a Wholly Owned Subsidiary in India"}
        updated="22 December 2026"
        answer={<>An Indian private limited company needs at least two shareholders. A foreign parent that wants to own 100% therefore puts one share in the name of a nominee, who holds it for the parent. The nominee has no benefit from the share. This is legal and usual, and it is declared to the Registrar with Forms MGT-4, MGT-5 and MGT-6.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="why" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why two shareholders are needed</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The Companies Act, 2013 sets a minimum of two members for a private company. A one person company exists, but only for individuals who are Indian citizens, so a foreign parent cannot use it.</p>

        <p className="text-gray-600 leading-relaxed mb-4">A usual split of 1,00,000 shares looks like this:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Holder</th><th scope="col" className="border border-gray-300 p-3 text-left">Shares</th><th scope="col" className="border border-gray-300 p-3 text-left">Real owner</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Parent company</th><td className="border border-gray-300 p-3">99,999</td><td className="border border-gray-300 p-3">Parent company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Nominee</th><td className="border border-gray-300 p-3">1</td><td className="border border-gray-300 p-3">Parent company</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If the number of members falls below two for more than six months, the remaining member can become personally liable for the company&apos;s debts from that time. Replace a nominee who leaves without delay.</p>

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who can be the nominee</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Person</th><th scope="col" className="border border-gray-300 p-3 text-left">Good</th><th scope="col" className="border border-gray-300 p-3 text-left">Watch for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Director or officer of the parent</th><td className="border border-gray-300 p-3">Loyal and easy to reach</td><td className="border border-gray-300 p-3">Needs notarised papers from abroad; must be replaced on leaving</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Another company in the group</th><td className="border border-gray-300 p-3">Does not resign</td><td className="border border-gray-300 p-3">Needs its own full set of apostilled papers and a resolution</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Resident director or Indian employee</th><td className="border border-gray-300 p-3">Signs quickly in India</td><td className="border border-gray-300 p-3">The shareholder record shows an Indian resident; plan the exit in writing</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional nominee</th><td className="border border-gray-300 p-3">Used to the forms</td><td className="border border-gray-300 p-3">Yearly fee; agreement needed</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Many parents choose a director of the parent. The person&apos;s passport and address proof are already needed for the <Link href="/documents-required-to-register-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">document set</Link>.</p>

        <p className="text-gray-600 leading-relaxed mb-4">A group company that really owns its shares is not a nominee. It is a second shareholder, and none of the forms below are needed.</p>

        <h2 id="forms" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The three forms</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Form</th><th scope="col" className="border border-gray-300 p-3 text-left">Who signs</th><th scope="col" className="border border-gray-300 p-3 text-left">What it says</th><th scope="col" className="border border-gray-300 p-3 text-left">When</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">MGT-4</th><td className="border border-gray-300 p-3">Nominee</td><td className="border border-gray-300 p-3">&quot;I hold this share, but the benefit belongs to the parent&quot;</td><td className="border border-gray-300 p-3">To the company, within 30 days of the entry in the register</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">MGT-5</th><td className="border border-gray-300 p-3">Parent</td><td className="border border-gray-300 p-3">&quot;The benefit of this share is ours&quot;</td><td className="border border-gray-300 p-3">To the company, within 30 days</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">MGT-6</th><td className="border border-gray-300 p-3">Company</td><td className="border border-gray-300 p-3">Passes both declarations to the Registrar</td><td className="border border-gray-300 p-3">Within 30 days of receiving them</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">These forms are often forgotten, because nobody asks for them at incorporation. The gap appears in due diligence years later. If MGT-6 was not filed, file it now with the additional fee.</p>

        <h2 id="deed" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to put in the nominee agreement</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>The nominee holds one share, with its number, for the parent.</li>
          <li>The nominee votes only as the parent instructs.</li>
          <li>Any dividend on the share goes to the parent.</li>
          <li>The nominee will sign a transfer form within a set number of days when asked, or on leaving the job.</li>
          <li>A named person can sign the transfer under a power of attorney if the nominee cannot be reached.</li>
          <li>Heirs of the nominee have no claim.</li>
          <li>The parent covers the nominee&apos;s costs and losses.</li>
        </ol>

        <h2 id="rbi" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The share in RBI and tax records</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>FC-GPR.</strong> The parent is the foreign investor. Keep the nominee&apos;s share visible in the shareholding list, with a note that the parent is the real owner. Agree on the presentation with your bank before filing.</li>
          <li><strong>Bank.</strong> The bank looks at real owners. Give it the nominee agreement with the ownership chart.</li>
          <li><strong>Significant owners.</strong> Individuals who hold 10% or more through the parent may have to declare this on Form BEN-1, and the company files BEN-2. This is separate from the nominee forms.</li>
          <li><strong>Tax.</strong> The parent pays tax on any dividend. The nominee has no income from the share.</li>
        </ul>

        <h2 id="change" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Changing the nominee</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Old nominee signs the transfer form (SH-4); stamp duty is paid.</li>
          <li>The board approves the transfer and updates the register.</li>
          <li>The new nominee and the parent sign new MGT-4 and MGT-5.</li>
          <li>The company files MGT-6 within 30 days.</li>
          <li>If one nominee lives in India and the other abroad, check the RBI reporting for the transfer.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Put this on the checklist for every executive who leaves the parent.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Need Help with the Second Share?"} description={"Tell us who could hold it. We will prepare the agreement and file the three forms."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Need Help with the Second Share?"} description={"Tell us who could hold it. We will prepare the agreement and file the three forms."} />
    </main>
  )
}
