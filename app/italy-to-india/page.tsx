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

const PAGE_URL = "https://www.theaucorp.com/italy-to-india"

const toc = [
  { id: "treaty", label: "The treaty is the main difference" },
  { id: "plan", label: "Three ways to earn from India" },
  { id: "family", label: "Family-owned groups" },
  { id: "docs", label: "From visura to apostille" },
  { id: "sector", label: "Where Italian companies work in India" },
  { id: "jv", label: "Joint venture or own company?" },
  { id: "staff", label: "Sending staff from Italy" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Can an Italian Srl open a company in India?", a: "Yes. An Srl or SpA can own 100% in most sectors on the automatic route." },
  { q: "What is the India-Italy treaty rate on royalties?", a: "Up to 20% on royalties and technical service fees. That is close to India's own rate, so the treaty helps little." },
  { q: "What is the dividend rate from India to Italy?", a: "15% if the Italian company holds at least 10%, otherwise a 25% cap, in which case India's lower domestic rate applies." },
  { q: "Do Italian documents need an apostille?", a: "Yes, plus a sworn translation into English." },
  { q: "Can an Italian fashion brand own its shops in India?", a: "Yes. Single-brand retail can be 100% foreign-owned, with local sourcing conditions above 51%." },
  { q: "Is there a social security agreement between India and Italy?", a: "None in force. Posted staff can end up paying in both countries." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Joint venture company", desc: "Control, exits and deadlock.", href: "/joint-venture-company-in-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Manufacturing company setup", desc: "Plants, permits and incentives.", href: "/manufacturing-company-setup-in-india" },
  { title: "Trademark registration", desc: "Protect the brand before launch.", href: "/trademark-registration-india" },
  { title: "Europe to India", desc: "The hub for European companies.", href: "/europe-to-india" },
]

export default function ItalyToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Italy to India: Company Setup for Italian SpA and Srl Groups"}
        description={"For an Italian SpA or Srl: why India's treaty gives little relief on royalties, sworn translation and apostille, joint ventures, family groups and machinery."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Italy to India" }]} />

      <GuideHero
        eyebrow={"Italy to India"}
        title={"Italy to India: Company Setup for Italian SpA and Srl Groups"}
        updated="22 December 2026"
        answer={<>An Italian SpA or Srl can own 100% of an Indian company in most sectors without prior approval. Papers need a sworn English translation and an apostille. Plan payments with care: India&apos;s treaty with Italy allows up to 20% tax on royalties and technical fees, so it gives far less relief than most European treaties. Many Italian groups therefore earn from India through dividends and product margin, not licence fees.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="treaty" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The treaty is the main difference</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment to</th><th scope="col" className="border border-gray-300 p-3 text-left">Dividends</th><th scope="col" className="border border-gray-300 p-3 text-left">Interest</th><th scope="col" className="border border-gray-300 p-3 text-left">Royalties and technical fees</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><strong>Italy</strong></th><td className="border border-gray-300 p-3">15% from a 10% holding, else 25%</td><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3"><strong>20%</strong></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Germany</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Austria</th><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Spain</th><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">15%</td><td className="border border-gray-300 p-3">10%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">India&apos;s own rate is about 20% to 22%, so on a design or technology licence the treaty saves an Italian company little or nothing. India has discussed lower rates with Italy, and reports differ on progress. Check the position on the day of payment.</p>

        <h2 id="plan" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Three ways to earn from India</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Dividends.</strong> 15% in India on a holding of 10% or more. In Italy, 95% of a qualifying foreign dividend is normally left out of taxable income.</li>
          <li><strong>Product margin.</strong> Sell machines or parts to your Indian company at an arm&apos;s length price. Customs duty applies, but there is no withholding tax on goods.</li>
          <li><strong>Licence and technical fees.</strong> Easy to agree, expensive to pay. If you use them, claim the credit in Italy and check that your Italian tax is high enough to absorb it.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Moving the licence to a group company in a lower-rate country only to cut the tax can fail. India tests whether that company has real substance and a business reason.</p>

        <h2 id="family" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Family-owned groups</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many Italian investors are family companies. This raises points that a listed group does not face:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Who is the real owner?</strong> India asks for people who hold 10% or more, directly or through a holding. Prepare a family ownership chart, including any fiduciaria or trust.</li>
          <li><strong>Who signs?</strong> The amministratore unico can sign alone. With a board, attach the resolution that gives the power.</li>
          <li><strong>Who holds the second share?</strong> India needs two shareholders. A family holding or a <Link href="/nominee-shareholder-india" className="text-blue-800 font-semibold hover:underline">nominee</Link> can do it.</li>
        </ul>

        <h2 id="docs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From visura to apostille</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Paper</th><th scope="col" className="border border-gray-300 p-3 text-left">Where it comes from</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Visura camerale, in English if possible</th><td className="border border-gray-300 p-3">Chamber of Commerce</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Statuto and atto costitutivo</th><td className="border border-gray-300 p-3">Your notaio</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Board resolution and power of attorney</th><td className="border border-gray-300 p-3">Signed before a notaio</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sworn translation (asseverazione)</th><td className="border border-gray-300 p-3">Court or notaio</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille on notarial and court papers</th><td className="border border-gray-300 p-3">Procura della Repubblica</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Apostille on administrative papers</th><td className="border border-gray-300 p-3">Prefettura</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The order matters: translate and swear first, then get the apostille for each act that needs one. Ask us for the order before you visit the notaio, because a second visit costs more than the first.</p>

        <h2 id="sector" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where Italian companies work in India</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Industry</th><th scope="col" className="border border-gray-300 p-3 text-left">Common places</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Packaging, textile and food machinery</th><td className="border border-gray-300 p-3">Ahmedabad, Coimbatore, Pune</td><td className="border border-gray-300 p-3">Service company first, assembly later</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Car and tractor parts</th><td className="border border-gray-300 p-3">Pune, Chennai, Gurugram</td><td className="border border-gray-300 p-3">Often near a customer&apos;s plant</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Leather and footwear</th><td className="border border-gray-300 p-3">Chennai, Agra, Kanpur</td><td className="border border-gray-300 p-3">Sourcing office or joint venture</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Fashion, furniture and design</th><td className="border border-gray-300 p-3">Mumbai, Delhi</td><td className="border border-gray-300 p-3">Single-brand shops have local sourcing rules above 51% foreign ownership</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Marble, tiles and ceramics</th><td className="border border-gray-300 p-3">Morbi, Rajasthan</td><td className="border border-gray-300 p-3">Machinery sales and service</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="jv" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Joint venture or own company?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Italian companies often start with an Indian partner who already sells their machines. It works best when you settle five things before you sign: who controls the board, who sets the price of parts, who owns improvements, what happens if one side stops paying in, and how you leave. Read <Link href="/joint-venture-company-in-india" className="text-blue-800 font-semibold hover:underline">joint ventures in India</Link>.</p>

        <p className="text-gray-600 leading-relaxed mb-4">If you want your own company, our fee is USD 750 to 1,000 with Indian government fees for share capital up to ₹10 lakh. It usually takes four to six weeks after the Italian papers are ready.</p>

        <h2 id="staff" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sending staff from Italy</h2>
        <p className="text-gray-600 leading-relaxed mb-4">There is no social security agreement in force between India and Italy. Staff posted to India pay Indian provident fund on their full salary from the first day, and may still have INPS duties at home. Include this double cost in the budget for every posting.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Entering India from Italy?"} description={"Tell us how you plan to earn from India: products, licence or dividends. We will show you the tax on each before you choose the structure."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "Italian Trade Agency", href: "https://www.ice.it/en" },
          { label: "Registro Imprese", href: "https://www.registroimprese.it/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Entering India from Italy?"} description={"Tell us how you plan to earn from India: products, licence or dividends. We will show you the tax on each before you choose the structure."} />
    </main>
  )
}
