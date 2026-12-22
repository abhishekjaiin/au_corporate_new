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

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-india"

const toc = [
  { id: "types", label: "Which type of company should you register?" },
  { id: "who", label: "Start from who you are" },
  { id: "eligibility", label: "What you must have before you file" },
  { id: "steps", label: "Company registration process in seven steps" },
  { id: "documents", label: "Documents required for company registration" },
  { id: "cost", label: "Company registration fees" },
  { id: "time", label: "How long company registration takes" },
  { id: "after", label: "What to do after registration" },
  { id: "city", label: "Does the city matter?" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How do I register a company in India?", a: "Choose a private limited company, arrange two shareholders and two directors with one resident in India, reserve a name in SPICe+ Part A and file SPICe+ Part B with your documents. PAN and TAN come with the certificate." },
  { q: "How much does company registration cost in India?", a: "The Ministry charges no form fee for authorised capital up to ₹15 lakh, but state stamp duty applies. AU Corporate charges USD 750 to 1,000 for a foreign-owned company, including those government charges for share capital up to ₹10 lakh." },
  { q: "How many days does company registration take?", a: "The filing stage takes 7 to 15 working days. A foreign owner should allow 4 to 6 weeks from complete documents, because the bank account takes longer." },
  { q: "Can a foreigner register a company in India?", a: "Yes. Foreign nationals and foreign companies can own up to 100% in most sectors. Investors from countries that share a land border with India need government approval first." },
  { q: "What is the minimum capital to register a company in India?", a: "There is none for a private limited company. Put in enough to pay 12 to 18 months of costs." },
  { q: "Can I register a company online from abroad?", a: "Yes. The forms are filed online. Papers signed abroad are notarised, apostilled and sent to India by courier. You do not need to travel." },
  { q: "What is the difference between company registration and incorporation?", a: "In everyday use they mean the same thing. Incorporation is the legal step that creates the company. Registration is also used for later steps such as GST registration." },
  { q: "Can one person register a company in India?", a: "An Indian citizen can form a one person company. Everyone else needs at least two shareholders, and the second can be a nominee who holds one share." },
]

const relatedCards = [
  { title: "Company incorporation process", desc: "Every form, in order.", href: "/company-incorporation-in-india" },
  { title: "Registration consultants", desc: "What we do and how to choose.", href: "/company-registration-consultants-india" },
  { title: "India subsidiary registration", desc: "For a parent company abroad.", href: "/india-subsidiary-registration" },
  { title: "Setup cost", desc: "What is included and what is not.", href: "/cost-of-setting-up-a-subsidiary-in-india" },
  { title: "Compare structures", desc: "Subsidiary, branch, liaison office or LLP.", href: "/subsidiary-vs-branch-vs-liaison-office-vs-llp" },
  { title: "Business setup in India", desc: "Licences and registrations after the certificate.", href: "/business-setup-in-india" },
]

export default function CompanyRegistrationInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in India: Types, Steps, Cost and Time"}
        description={"How company registration in India works for foreign companies, NRIs and founders: five company types compared, seven steps, documents, fees and timeline."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration" }]} />

      <GuideHero
        eyebrow={"Company registration"}
        title={"Company Registration in India: Types, Steps, Cost and Time"}
        updated="22 December 2026"
        answer={<>Company registration in India is done online with the Ministry of Corporate Affairs. Most businesses register a private limited company: two shareholders, two directors, one of them resident in India, and an Indian address. There is no minimum capital. For a foreign owner, allow 4 to 6 weeks from complete documents to a working bank account. AU Corporate charges USD 750 to 1,000 for a foreign-owned company, including government fees for share capital up to ₹10 lakh.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="types" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Which type of company should you register?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Type</th><th scope="col" className="border border-gray-300 p-3 text-left">People needed</th><th scope="col" className="border border-gray-300 p-3 text-left">Who can use it</th><th scope="col" className="border border-gray-300 p-3 text-left">Best for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/private-limited-company-registration" className="text-blue-800 font-semibold hover:underline">Private limited company</Link></th><td className="border border-gray-300 p-3">2 shareholders, 2 directors</td><td className="border border-gray-300 p-3">Indian and foreign owners</td><td className="border border-gray-300 p-3">Hiring, selling, raising money</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><Link href="/llp-registration-in-india" className="text-blue-800 font-semibold hover:underline">Limited liability partnership (LLP)</Link></th><td className="border border-gray-300 p-3">2 designated partners</td><td className="border border-gray-300 p-3">Indian owners; foreign owners in some sectors</td><td className="border border-gray-300 p-3">Professional firms with few owners</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">One person company</th><td className="border border-gray-300 p-3">1 shareholder, 1 nominee</td><td className="border border-gray-300 p-3">Indian citizens only, resident or not</td><td className="border border-gray-300 p-3">A single founder starting small</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Public limited company</th><td className="border border-gray-300 p-3">7 shareholders, 3 directors</td><td className="border border-gray-300 p-3">Indian and foreign owners</td><td className="border border-gray-300 p-3">Large businesses that plan to list</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Section 8 company</th><td className="border border-gray-300 p-3">2 shareholders, 2 directors</td><td className="border border-gray-300 p-3">Charitable and non-profit work</td><td className="border border-gray-300 p-3">Foundations, not businesses</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If you are not sure, start with the private limited company. Banks know it, investors expect it and a foreign parent can own all of it in most sectors.</p>

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Start from who you are</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The form is the same, but the documents and the extra filings change with the owner.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">You are</th><th scope="col" className="border border-gray-300 p-3 text-left">What changes</th><th scope="col" className="border border-gray-300 p-3 text-left">Read next</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A company abroad</th><td className="border border-gray-300 p-3">Parent&apos;s papers need an apostille; shares are reported to the RBI</td><td className="border border-gray-300 p-3"><Link href="/india-subsidiary-registration" className="text-blue-800 font-semibold hover:underline">India subsidiary registration</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A foreign company that wants an office, not a new company</th><td className="border border-gray-300 p-3">Bank or RBI approval, then Form FC-1</td><td className="border border-gray-300 p-3"><Link href="/foreign-company-registration-in-india" className="text-blue-800 font-semibold hover:underline">Foreign company registration</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">An NRI or OCI abroad</th><td className="border border-gray-300 p-3">You choose between a repatriable and a non-repatriable investment</td><td className="border border-gray-300 p-3"><Link href="/company-registration-in-india-for-nri" className="text-blue-800 font-semibold hover:underline">Registration for NRIs</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Founders living in India</th><td className="border border-gray-300 p-3">PAN and Aadhaar are enough for identity; no RBI filing</td><td className="border border-gray-300 p-3"><Link href="/private-limited-company-registration" className="text-blue-800 font-semibold hover:underline">Private limited company registration</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">An Indian and a foreign partner together</th><td className="border border-gray-300 p-3">You need a shareholders&apos; agreement before you file</td><td className="border border-gray-300 p-3"><Link href="/joint-venture-company-in-india" className="text-blue-800 font-semibold hover:underline">Joint venture company</Link></td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="eligibility" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What you must have before you file</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Two shareholders.</strong> They can be people or companies, from India or abroad.</li>
          <li><strong>Two directors.</strong> At least one must have stayed in India for 182 days or more in the financial year. If you have nobody, use a <Link href="/resident-director-services-india" className="text-blue-800 font-semibold hover:underline">resident director service</Link>.</li>
          <li><strong>An address in India.</strong> It can be a leased office, a co-working space with proper papers or a <Link href="/registered-office-service-india" className="text-blue-800 font-semibold hover:underline">registered office service</Link>.</li>
          <li><strong>A name that is free.</strong> It must not match an existing company, LLP or trademark. See <Link href="/company-name-registration-india" className="text-blue-800 font-semibold hover:underline">company name check</Link>.</li>
          <li><strong>A business activity that is allowed.</strong> Foreign owners should check <Link href="/can-a-foreign-company-own-100-percent-of-an-indian-company" className="text-blue-800 font-semibold hover:underline">the ownership limits by sector</Link> first.</li>
        </ul>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Company registration process in seven steps</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Choose the structure and the owners.</strong> Decide the shareholders, directors, share capital and state.</li>
          <li><strong>Collect the documents.</strong> Papers signed abroad are notarised and apostilled.</li>
          <li><strong>Get digital signatures.</strong> Directors sign online, so each needs a digital signature certificate.</li>
          <li><strong>Reserve the name.</strong> This is Part A of the SPICe+ web form.</li>
          <li><strong>File the registration.</strong> Part B carries the company&apos;s rules, the directors&apos; details and the address.</li>
          <li><strong>Receive the certificate.</strong> The certificate of incorporation shows the company number, and PAN and TAN come with it.</li>
          <li><strong>Open the bank account and bring in the capital.</strong> The company can then start work.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Each form is explained in our <Link href="/company-incorporation-in-india" className="text-blue-800 font-semibold hover:underline">company incorporation guide</Link>.</p>

        <h2 id="documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Documents required for company registration</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">From</th><th scope="col" className="border border-gray-300 p-3 text-left">Documents</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Each director and individual shareholder</th><td className="border border-gray-300 p-3">Passport or PAN and Aadhaar, recent address proof, photo, email, mobile number</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A company that will hold shares</th><td className="border border-gray-300 p-3">Certificate of incorporation, charter documents, board resolution</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">The office in India</th><td className="border border-gray-300 p-3">Lease or ownership proof, utility bill not older than two months, owner&apos;s no-objection letter</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Foreign owners can use our <Link href="/documents-required-to-register-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">full documents checklist</Link>, which lists the apostille route for each country.</p>

        <h2 id="cost" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Company registration fees</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Three things make up the cost.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Government filing fee.</strong> The Ministry charges no form fee for authorised capital up to ₹15 lakh. Above that, the fee rises with the capital.</li>
          <li><strong>Stamp duty.</strong> Each state sets its own, so the same company costs a little more in one state than in another.</li>
          <li><strong>Professional fee.</strong> Our fee for a foreign-owned company is USD 750 to 1,000. It covers the government fees and stamp duty for share capital up to ₹10 lakh, the bank account, the share issue and the RBI filing.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Notary, apostille and courier charges in your own country are extra. For other structures you get a fixed quote in writing. See the <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">full cost guide</Link> and <Link href="/annual-cost-of-running-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">what it costs to run the company each year</Link>.</p>

        <h2 id="time" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How long company registration takes</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Stage</th><th scope="col" className="border border-gray-300 p-3 text-left">Usual time</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Signing and apostille abroad</th><td className="border border-gray-300 p-3">1 to 3 weeks</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Name, registration, PAN and TAN</th><td className="border border-gray-300 p-3">7 to 15 working days</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank account</th><td className="border border-gray-300 p-3">1 to 3 weeks</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Total from complete documents</th><td className="border border-gray-300 p-3">4 to 6 weeks</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A company with only Indian resident owners skips the first stage. The usual reasons for delay are a rejected name, an old utility bill and slow bank checks. <Link href="/how-long-to-set-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">Week-by-week timeline</Link>.</p>

        <h2 id="after" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to do after registration</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The certificate is not the end. These dates start running on the day the company is registered:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>First board meeting and first auditor: within <strong>30 days</strong>.</li>
          <li>Share certificates for the first shareholders: within <strong>two months</strong>.</li>
          <li>Declaration that the capital has been paid (Form INC-20A): within <strong>180 days</strong>. The company cannot start business or borrow before this.</li>
          <li>Shares issued to a foreign owner: report in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">Form FC-GPR</Link> within <strong>30 days</strong> of the issue.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">After that, every company files yearly accounts and a tax return, even if it had no sales. The <Link href="/compliance-calendar" className="text-blue-800 font-semibold hover:underline">compliance calendar</Link> shows each date.</p>

        <h2 id="city" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Does the city matter?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The registration form is national, but the state decides the stamp duty, the shops registration and whether professional tax applies. We have guides for <Link href="/company-registration-in-delhi" className="text-blue-800 font-semibold hover:underline">Delhi</Link>, <Link href="/company-registration-in-gurugram" className="text-blue-800 font-semibold hover:underline">Gurugram</Link>, <Link href="/company-registration-in-noida" className="text-blue-800 font-semibold hover:underline">Noida</Link>, <Link href="/company-registration-in-mumbai" className="text-blue-800 font-semibold hover:underline">Mumbai</Link>, <Link href="/company-registration-in-pune" className="text-blue-800 font-semibold hover:underline">Pune</Link>, <Link href="/company-registration-in-bengaluru" className="text-blue-800 font-semibold hover:underline">Bengaluru</Link>, <Link href="/company-registration-in-hyderabad" className="text-blue-800 font-semibold hover:underline">Hyderabad</Link> and <Link href="/company-registration-in-chennai" className="text-blue-800 font-semibold hover:underline">Chennai</Link>.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Register Your Company in India"} description={"Tell us who will own the company and what it will do. A Chartered Accountant will suggest the structure and send a fixed fee in writing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment", "fema-reporting"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Register Your Company in India"} description={"Tell us who will own the company and what it will do. A Chartered Accountant will suggest the structure and send a fixed fee in writing."} />
    </main>
  )
}
