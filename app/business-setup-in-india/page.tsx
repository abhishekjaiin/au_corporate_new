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

const PAGE_URL = "https://www.theaucorp.com/business-setup-in-india"

const toc = [
  { id: "which", label: "Which registrations do you need?" },
  { id: "sector", label: "Extra licences by sector" },
  { id: "plan", label: "A 90-day plan" },
  { id: "traps", label: "Four things that slow foreign owners down" },
  { id: "budget", label: "What to budget" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How do I set up a business in India as a foreigner?", a: "Form a private limited company, open a bank account, send the capital, then get the registrations your activity needs, such as GST and a shops registration." },
  { q: "Is GST registration needed on day one?", a: "Only if you cross the limit, sell goods to other states or fall in a category that must register. Many foreign-owned companies register early so that they can claim credits and export without paying tax." },
  { q: "Do I need an import export code?", a: "Yes, if you import or export goods. A company that only exports services needs it mainly when it wants benefits under the trade policy." },
  { q: "Can I set up a business in India without an office?", a: "You need a registered address. A small team can work from home or a co-working space, if the papers for the address are in order." },
  { q: "How long does business setup take in India?", a: "About 90 days from the first signed document to a trading company with staff. A factory takes much longer." },
  { q: "What licences does an IT company need in India?", a: "Usually none beyond the company, tax, bank and labour registrations. STPI or SEZ registration is optional and depends on your plans." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "The first step.", href: "/company-registration-in-india" },
  { title: "India entry strategy", desc: "Decide what to set up, and where.", href: "/india-entry-strategy" },
  { title: "Manufacturing setup", desc: "Factory approvals.", href: "/manufacturing-company-setup-in-india" },
  { title: "Cost of hiring employees", desc: "What a salary really costs.", href: "/cost-of-hiring-employees-in-india" },
  { title: "GCC setup", desc: "For larger technology and finance teams.", href: "/gcc-setup-india" },
  { title: "Compliance calendar", desc: "Every date in the year.", href: "/compliance-calendar" },
  { title: "Import export code", desc: "How to apply and keep it active.", href: "/import-export-code-india" },
  { title: "Trademark registration", desc: "File before you launch.", href: "/trademark-registration-india" },
]

export default function BusinessSetupInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Business Setup in India: Registrations and Licences for the First 90 Days"}
        description={"Business setup in India after the company is formed: which registrations you need, which you do not, who gives them, and a 90-day plan for foreign owners."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Business Setup" }]} />

      <GuideHero
        eyebrow={"Business setup"}
        title={"Business Setup in India: Registrations and Licences for the First 90 Days"}
        updated="22 December 2026"
        answer={<>Business setup in India has two parts. First you register the company. Then you get the registrations that let it trade, hire and import: a bank account, GST, provident fund, a shops registration and, if you import or export, an importer code. Which ones apply depends on what you do and where. A service company with a small team is usually ready in about 90 days from the first signed document.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="which" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Which registrations do you need?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Registration</th><th scope="col" className="border border-gray-300 p-3 text-left">You need it when</th><th scope="col" className="border border-gray-300 p-3 text-left">Who gives it</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">PAN and TAN</th><td className="border border-gray-300 p-3">Always</td><td className="border border-gray-300 p-3">Issued with the company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank account</th><td className="border border-gray-300 p-3">Always</td><td className="border border-gray-300 p-3">A bank in India</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST</th><td className="border border-gray-300 p-3">Sales pass ₹20 lakh for services or ₹40 lakh for goods (lower in some states), or you sell goods to other states, or you want tax credits</td><td className="border border-gray-300 p-3">GST portal</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Importer Exporter Code</th><td className="border border-gray-300 p-3">You import or export goods</td><td className="border border-gray-300 p-3">Directorate General of Foreign Trade</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Provident fund (EPFO)</th><td className="border border-gray-300 p-3">You have 20 or more employees; many start earlier</td><td className="border border-gray-300 p-3">EPFO</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Employee insurance (ESIC)</th><td className="border border-gray-300 p-3">You have 10 or more employees, with some below the wage limit</td><td className="border border-gray-300 p-3">ESIC</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shops and establishments</th><td className="border border-gray-300 p-3">You open an office or shop; rules differ by state</td><td className="border border-gray-300 p-3">State labour department</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">You employ people in a state that charges it</td><td className="border border-gray-300 p-3">State or city</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Trade licence</th><td className="border border-gray-300 p-3">Your city requires one for the premises</td><td className="border border-gray-300 p-3">Municipal body</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If a consultant sends you a list of 20 registrations, ask which rule makes each one necessary.</p>

        <h2 id="sector" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Extra licences by sector</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Business</th><th scope="col" className="border border-gray-300 p-3 text-left">Extra step</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Food and drink</th><td className="border border-gray-300 p-3">Food safety (FSSAI) licence</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Factory</th><td className="border border-gray-300 p-3">Building plan, factory licence, pollution consent, fire approval. See <Link href="/manufacturing-company-setup-in-india" className="text-blue-800 font-semibold hover:underline">manufacturing setup</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Medical devices and drugs</th><td className="border border-gray-300 p-3">Licence from the drug regulator</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Lending and payments</th><td className="border border-gray-300 p-3">RBI registration before you begin</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Telecom and internet services</th><td className="border border-gray-300 p-3">Authorisation from the telecom department</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Electronics and many imported goods</th><td className="border border-gray-300 p-3">BIS certification before import</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software sold to consumers from abroad</th><td className="border border-gray-300 p-3"><Link href="/oidar-gst-registration-india" className="text-blue-800 font-semibold hover:underline">GST for overseas digital services</Link>, even with no company in India</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="plan" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A 90-day plan</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Days</th><th scope="col" className="border border-gray-300 p-3 text-left">Do this</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1 to 20</th><td className="border border-gray-300 p-3">Choose the <Link href="/subsidiary-vs-branch-vs-liaison-office-vs-llp" className="text-blue-800 font-semibold hover:underline">structure</Link> and state; sign and apostille the parent&apos;s papers</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">21 to 40</th><td className="border border-gray-300 p-3">Reserve the name, file the incorporation, receive PAN and TAN</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">35 to 55</th><td className="border border-gray-300 p-3">Open the <Link href="/bank-account-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">bank account</Link>; send the share capital</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">50 to 65</th><td className="border border-gray-300 p-3">Issue shares, file FC-GPR, file INC-20A, appoint the auditor</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">55 to 75</th><td className="border border-gray-300 p-3">Apply for GST, shops registration and, if needed, the importer code</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">60 to 90</th><td className="border border-gray-300 p-3">Sign employment contracts, start payroll, sign the agreement with the parent</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The steps overlap on purpose. Start the lease search and the first hires while the bank is still checking papers.</p>

        <h2 id="traps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Four things that slow foreign owners down</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>GST needs a real place of business.</strong> An officer may visit. A postal address without papers can lead to a refusal.</li>
          <li><strong>The first hire starts several clocks.</strong> Payroll tax, provident fund and state rules begin with the first salary.</li>
          <li><strong>Imports wait for the code.</strong> Goods can sit at the port, and storage is charged by the day.</li>
          <li><strong>The parent pays bills for the Indian company.</strong> This is common in month one and hard to fix later, because it is neither share capital nor a proper loan. Send capital first.</li>
        </ol>

        <h2 id="budget" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to budget</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Company registration with us costs USD 750 to 1,000. GST, importer code, provident fund and state registrations are quoted together, because the list depends on your business. Most government fees for these are small. The larger costs are the office deposit, salaries and <Link href="/annual-cost-of-running-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">yearly compliance</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Get Your Registration List"} description={"Tell us your activity, city and team size. We will list the registrations you need, and the ones you can skip."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["cgst", "social-security", "companies"]} />
        <GuideSources sources={[
          { label: "GST portal", href: "https://www.gst.gov.in/" },
          { label: "Directorate General of Foreign Trade", href: "https://www.dgft.gov.in/" },
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Get Your Registration List"} description={"Tell us your activity, city and team size. We will list the registrations you need, and the ones you can skip."} />
    </main>
  )
}
