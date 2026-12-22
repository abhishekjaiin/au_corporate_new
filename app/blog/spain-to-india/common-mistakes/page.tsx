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

const PAGE_URL = "https://www.theaucorp.com/spain-to-india/common-mistakes"

const toc = [
  { id: "list", label: "Eleven mistakes and their fixes" },
  { id: "spanish-forms", label: "The Spanish forms, and which one is missed most" },
  { id: "notary", label: "Notary, apostille and powers of attorney" },
  { id: "money", label: "The 15% dividend surprise" },
  { id: "people", label: "People: no agreement on social security" },
  { id: "calendar", label: "A calendar that joins the two countries" },
  { id: "check", label: "A five-minute self-check" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Which Spanish form is missed most?", a: "D-5A is the easiest to miss. It is due within one month of the investment, and nobody in India will remind you." },
  { q: "Is the dividend rate from India to Spain 10%?", a: "No. The treaty rate is 15% for all shareholders. Royalties and technical fees are 10%." },
  { q: "Can we use a poder general in India?", a: "Do not rely on it. Prepare a special power that names the Indian company and each act, with a sworn English translation and apostille, plus a board resolution." },
  { q: "Does the apostille cover the translation?", a: "Only if the translation was added in the right way before the apostille. Ask the notary and the sworn translator to agree on the order." },
  { q: "Does a Spanish SL need approval to invest in India?", a: "In most sectors no approval is needed in India. In Spain the investment is declared after it is made." },
]

const relatedCards = [
  { title: "Spain to India guide", desc: "Structure, cost and steps.", href: "/spain-to-india" },
  { title: "Spanish parent obligations", desc: "Forms, tax and records in Spain.", href: "/spain-to-india/spanish-parent-obligations" },
  { title: "India-Spain tax treaty", desc: "Rates and relief.", href: "/spain-to-india/india-spain-dtaa" },
  { title: "Compliance calendar", desc: "India and Spain, month by month.", href: "/spain-to-india/compliance-calendar" },
]

export default function SpainToIndiaCommonMistakesPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Common Mistakes Spanish Companies Make in India, and How to Avoid Them"}
        description={"Where Spanish SL and SA companies go wrong in India: D-5A and D-8 filings, sworn translation, notary powers, 15% dividends, RETA staff and August delays."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en-ES"
        isPartOfUrl="https://www.theaucorp.com/spain-to-india"
      />

      <Breadcrumb items={[{ label: "Spain to India", href: "/spain-to-india" }, { label: "Common mistakes" }]} />

      <GuideHero
        eyebrow={"Common mistakes"}
        title={"Common Mistakes Spanish Companies Make in India, and How to Avoid Them"}
        updated="22 December 2026"
        answer={<>Check the Spanish side first: the investment is made in India, but form D-5A is not filed in Spain within one month. Next come powers of attorney that Indian banks cannot use, translations left outside the apostille, a dividend budgeted at 10% when the treaty rate is 15%, and staff sent to India with no social security agreement to protect them.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="list" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Eleven mistakes and their fixes</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Mistake</th><th scope="col" className="border border-gray-300 p-3 text-left">What happens</th><th scope="col" className="border border-gray-300 p-3 text-left">Fix</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">D-5A not filed after buying the Indian shares</th><td className="border border-gray-300 p-3">Late declaration in Spain, with a possible fine</td><td className="border border-gray-300 p-3">File within one month of the Indian share date</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">D-8 yearly report forgotten</th><td className="border border-gray-300 p-3">Gap found when the group sells or borrows</td><td className="border border-gray-300 p-3">Report due seven months after the Indian year end: 31 October</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend budgeted at 10%</th><td className="border border-gray-300 p-3">Cash is short by 5%</td><td className="border border-gray-300 p-3">The India-Spain treaty rate is 15%, whatever the holding</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">General power of attorney (poder general) used in India</th><td className="border border-gray-300 p-3">Bank or Registrar does not accept it</td><td className="border border-gray-300 p-3">A special power, in English and Spanish, naming the Indian company and each act</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille placed before the sworn translation</th><td className="border border-gray-300 p-3">The translation is not covered</td><td className="border border-gray-300 p-3">Ask the notary and translator for the right order first</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Two surnames cut short on some forms</th><td className="border border-gray-300 p-3">Passport, tax number and share register do not match</td><td className="border border-gray-300 p-3">Use all names exactly as in the passport</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company described as &quot;SL&quot; only</th><td className="border border-gray-300 p-3">Bank asks what it is</td><td className="border border-gray-300 p-3">Give the full form and the Mercantile Registry details</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Staff sent as if within the EU</th><td className="border border-gray-300 p-3">Contributions in both countries</td><td className="border border-gray-300 p-3">Plan the cost: there is no agreement to rely on</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Loan from Spain without a declaration</th><td className="border border-gray-300 p-3">Problems in both countries</td><td className="border border-gray-300 p-3">Register in India before the money arrives; declare large loans in Spain</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Closing work planned for August</th><td className="border border-gray-300 p-3">Indian dates continue while Spain is on holiday</td><td className="border border-gray-300 p-3">Name a person with signing power for August</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Transfer pricing file copied from Spain</th><td className="border border-gray-300 p-3">Indian officer rejects foreign benchmarks</td><td className="border border-gray-300 p-3">Use Indian comparables and Form 48</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="spanish-forms" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The Spanish forms, and which one is missed most</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Form</th><th scope="col" className="border border-gray-300 p-3 text-left">For</th><th scope="col" className="border border-gray-300 p-3 text-left">When</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">D-5A</th><td className="border border-gray-300 p-3">Buying or paying into 10% or more of the Indian company</td><td className="border border-gray-300 p-3">Within one month</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">D-5B</th><td className="border border-gray-300 p-3">Selling the holding</td><td className="border border-gray-300 p-3">Within one month</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">D-8</th><td className="border border-gray-300 p-3">Yearly report on the Indian company, above set sizes or for a holding company</td><td className="border border-gray-300 p-3">Within seven months of its year end</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Modelo 232</th><td className="border border-gray-300 p-3">Dealings with related parties and some listed countries</td><td className="border border-gray-300 p-3">In the eleventh month after the year ends, usually November</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Modelo 720</th><td className="border border-gray-300 p-3">Assets abroad</td><td className="border border-gray-300 p-3">By 31 March; companies that record the assets in their accounts are generally exempt</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The D-5A is the one most easily missed, because no Indian adviser will mention it and the Spanish accountant may not know the Indian share date. Send your Spanish adviser the share certificate on the day it is issued. Details: <Link href="/spain-to-india/spanish-parent-obligations" className="text-blue-800 font-semibold hover:underline">Spanish parent obligations</Link>.</p>

        <h2 id="notary" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Notary, apostille and powers of attorney</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Spanish groups often work through an apoderado with wide powers. In India this creates three problems:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Indian banks want a board resolution as well as the power.</li>
          <li>The power must list the acts: sign the memorandum, open the account, appoint directors, file forms.</li>
          <li>A notarial deed in Spanish needs a sworn translation (traductor jurado) of all pages, not a summary.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">For notarial deeds the apostille normally comes from the notaries&apos; college (Colegio Notarial). For other public papers it comes from a different office, so ask which one before you travel. Follow the order in <Link href="/spain-to-india/documents-apostille-and-sworn-translation" className="text-blue-800 font-semibold hover:underline">documents and sworn translation</Link>.</p>

        <h2 id="money" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The 15% dividend surprise</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many Spanish groups compare notes with a German or Dutch company and plan with 10%. The treaty between India and Spain says 15% for every shareholder. Royalties and technical fees are 10%.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Example</h3>

        <p className="text-gray-600 leading-relaxed mb-4">The Indian company pays a dividend of ₹2 crore. At 15% the tax is ₹30 lakh, not ₹20 lakh. In Spain most of the dividend is usually exempt, so the Indian tax is not recovered. If the Indian company also uses your brand or know-how, a properly priced royalty at 10% may be part of the answer. It must be real, and priced at arm&apos;s length. See <Link href="/spain-to-india/india-spain-dtaa" className="text-blue-800 font-semibold hover:underline">the India-Spain treaty</Link>.</p>

        <h2 id="people" className="text-2xl font-bold text-gray-900 mt-12 mb-4">People: no agreement on social security</h2>
        <p className="text-gray-600 leading-relaxed mb-4">India has agreements with Germany, France, the Netherlands and others. We found none in force with Spain. A Spanish employee on an Indian assignment can therefore pay into the Indian provident fund on full wages and still keep Spanish cover through a special agreement (convenio especial).</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Put this cost in the assignment budget.</li>
          <li>Check the Spanish income tax exemption for work abroad (article 7.p) with a Spanish adviser.</li>
          <li>An autónomo in the RETA system who works in India for months needs the same checks.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">More in <Link href="/spain-to-india/spanish-employees-in-india" className="text-blue-800 font-semibold hover:underline">Spanish employees in India</Link>.</p>

        <h2 id="calendar" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A calendar that joins the two countries</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Month</th><th scope="col" className="border border-gray-300 p-3 text-left">India</th><th scope="col" className="border border-gray-300 p-3 text-left">Spain</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">March</th><td className="border border-gray-300 p-3">Year ends on the 31st</td><td className="border border-gray-300 p-3">Modelo 720 where due</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">May to July</th><td className="border border-gray-300 p-3">Audit; RBI yearly return by 15 July</td><td className="border border-gray-300 p-3">Company accounts and corporate tax</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">August</th><td className="border border-gray-300 p-3">Monthly tax, GST and payroll continue</td><td className="border border-gray-300 p-3">Holidays: name a substitute</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">September</th><td className="border border-gray-300 p-3">Annual meeting by the 30th</td><td className="border border-gray-300 p-3">—</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">October</th><td className="border border-gray-300 p-3">Transfer pricing report by the 31st</td><td className="border border-gray-300 p-3">D-8 by the 31st</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">November</th><td className="border border-gray-300 p-3">Tax return by the 30th</td><td className="border border-gray-300 p-3">Modelo 232</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Put the two October dates in one project. Both need the same audited Indian accounts.</p>

        <h2 id="check" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A five-minute self-check</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Do you have the D-5A receipt for each capital payment?</li>
          <li>Does the amount equal the one in India&apos;s <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link>?</li>
          <li>Is there a signed contract for every charge between the two companies?</li>
          <li>Is there a residence certificate from the Agencia Tributaria for this year, naming the treaty?</li>
          <li>Who signs in August?</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">If you answered no to any of these, fix it before the next payment to India.</p>

        <GuideServiceBox path="/spain-to-india/common-mistakes" />

        <GuideCTA title={"Want a Quick Check of Your Indian Company?"} description={"Send us the share issue dates and the Spanish filings you made. We will compare them and list any gap."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["fema-reporting", "apostille", "foreign-investment"]} />
        <GuideSources sources={[
          { label: "Ministerio de Economía: declarations of foreign investment (PDF)", href: "https://comercio.gob.es/es-es/inversiones_exteriores/declaraciones_inversion/Documents/Guia_Explicativa_Regimen_Declaracion_Inversiones_Exteriores.pdf" },
          { label: "Agencia Tributaria", href: "https://sede.agenciatributaria.gob.es/" },
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Want a Quick Check of Your Indian Company?"} description={"Send us the share issue dates and the Spanish filings you made. We will compare them and list any gap."} />
    </main>
  )
}
