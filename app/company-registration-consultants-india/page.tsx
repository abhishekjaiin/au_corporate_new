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

const PAGE_URL = "https://www.theaucorp.com/company-registration-consultants-india"

const toc = [
  { id: "do", label: "What a company registration consultant does" },
  { id: "types", label: "Who offers this service, and how they differ" },
  { id: "questions", label: "Ten questions to ask any consultant" },
  { id: "flags", label: "Warning signs" },
  { id: "fee", label: "Our fee" },
  { id: "proof", label: "Work you can read about" },
  { id: "who", label: "Who we are not right for" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What does a company registration consultant do in India?", a: "A consultant chooses the structure with you, checks the documents, reserves the name, files the incorporation and helps with the bank account. For a foreign owner, the consultant should also issue the shares and file FC-GPR." },
  { q: "How much do company registration consultants charge in India?", a: "Fees vary with what is included. AU Corporate charges a foreign owner USD 750 to 1,000, with government fees for share capital up to ₹10 lakh and the RBI filing included." },
  { q: "Do I need a CA or CS to register a company in India?", a: "The incorporation form must be certified by a practising Chartered Accountant, Company Secretary, Cost Accountant or advocate, so you need one of them." },
  { q: "Can a consultant be my resident director?", a: "Some firms provide one. Ask who the person is, what they may sign and the yearly fee. Our resident director service sets this out in writing." },
  { q: "Do I need to travel to India to meet the consultant?", a: "No. Calls are by video and documents move by courier." },
  { q: "Can you register a company outside Delhi?", a: "Yes. Filing is online, so we register companies in every state. We also have associates in Mumbai, Pune, Bengaluru, Hyderabad and Chennai for work that needs a visit." },
  { q: "Can you take over from my current consultant?", a: "Yes. We first review past filings and list any gap, then take over the calendar." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "Types, steps, fees and time.", href: "/company-registration-in-india" },
  { title: "India subsidiary registration", desc: "Our main service for foreign parents.", href: "/india-subsidiary-registration" },
  { title: "India entry strategy", desc: "Decide before you register.", href: "/india-entry-strategy" },
  { title: "Resident director", desc: "A director who lives in India.", href: "/resident-director-services-india" },
  { title: "Change your compliance firm", desc: "How a handover works.", href: "/switch-compliance-provider-india" },
  { title: "Case studies", desc: "Work we have done.", href: "/case-studies" },
]

export default function CompanyRegistrationConsultantsIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration Consultants in India for Foreign Companies"}
        description={"Chartered Accountants and Company Secretaries who register companies in India for foreign owners. What we do, the fee, and 10 questions to ask any consultant."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Registration Consultants" }]} />

      <GuideHero
        eyebrow={"Company registration consultants"}
        title={"Company Registration Consultants in India for Foreign Companies"}
        updated="22 December 2026"
        answer={<>AU Corporate is a firm of Chartered Accountants and Company Secretaries in New Delhi that registers companies in India for foreign owners. We check the structure, prepare and file the incorporation, open the bank account, issue the shares and report them to the RBI. The fee is USD 750 to 1,000, including government fees for share capital up to ₹10 lakh. We have worked with foreign companies since 2016.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="do" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What a company registration consultant does</h2>
        <p className="text-gray-600 leading-relaxed mb-4">You could file the form yourself. What you pay a consultant for is the judgement around it.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Stage</th><th scope="col" className="border border-gray-300 p-3 text-left">What we do</th><th scope="col" className="border border-gray-300 p-3 text-left">What you do</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Before filing</th><td className="border border-gray-300 p-3">Check foreign ownership limits, choose the structure and the state, plan the capital</td><td className="border border-gray-300 p-3">Tell us your plan on one call</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Documents</th><td className="border border-gray-300 p-3">Send a list for your country and check each paper before you pay for the apostille</td><td className="border border-gray-300 p-3">Sign, notarise, apostille</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Filing</th><td className="border border-gray-300 p-3">Prepare the memorandum, articles and SPICe+, and answer the Registrar</td><td className="border border-gray-300 p-3">Approve the drafts</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank</th><td className="border border-gray-300 p-3">Prepare the file and speak to the bank</td><td className="border border-gray-300 p-3">Answer the bank&apos;s identity questions</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Money</th><td className="border border-gray-300 p-3">Get the shares valued and issued, then file FC-GPR</td><td className="border border-gray-300 p-3">Send the capital</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">First 180 days</th><td className="border border-gray-300 p-3">Auditor, INC-20A, tax and GST registrations</td><td className="border border-gray-300 p-3">Review and sign</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="types" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who offers this service, and how they differ</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Provider</th><th scope="col" className="border border-gray-300 p-3 text-left">Good at</th><th scope="col" className="border border-gray-300 p-3 text-left">Check before you hire</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Online filing portal</th><td className="border border-gray-300 p-3">A low price for a simple company with Indian owners</td><td className="border border-gray-300 p-3">Who handles the bank and the RBI filing</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company Secretary firm</th><td className="border border-gray-300 p-3">Company law forms and board papers</td><td className="border border-gray-300 p-3">Who handles tax and accounts afterwards</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Chartered Accountant firm</th><td className="border border-gray-300 p-3">Tax, accounts, foreign investment</td><td className="border border-gray-300 p-3">Who prepares company law records</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Law firm</th><td className="border border-gray-300 p-3">Agreements, disputes, regulated sectors</td><td className="border border-gray-300 p-3">The cost of routine filings</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Large advisory network</th><td className="border border-gray-300 p-3">Many countries at once</td><td className="border border-gray-300 p-3">Which local office does the work</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A foreign-owned company needs company law, tax and RBI work to agree with each other. That is why we keep Chartered Accountants and Company Secretaries in one team.</p>

        <h2 id="questions" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Ten questions to ask any consultant</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Who signs and certifies my incorporation form, and are they in practice?</li>
          <li>How many foreign-owned companies did you register in the past year?</li>
          <li>Is the RBI filing, FC-GPR, in your fee?</li>
          <li>Are government fees and stamp duty in your fee? Up to what capital?</li>
          <li>Who will be the resident director, and what does it cost each year?</li>
          <li>Which bank do you suggest, and who fills in its form?</li>
          <li>What happens if the name is rejected? Do I pay again?</li>
          <li>Who does the monthly accounts and tax after registration?</li>
          <li>Will I get my own logins and a full copy of every filing?</li>
          <li>Can I see the fee and scope in writing before you start?</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Ask us the same questions. Our answers go in the written quote.</p>

        <h2 id="flags" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Warning signs</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>A very low price that leaves out the bank account, the share issue or the RBI filing.</li>
          <li>&quot;100% approval guaranteed&quot;. The Registrar and the bank decide, not the consultant.</li>
          <li>A resident director whose name you do not see until after you pay.</li>
          <li>Use of the consultant&apos;s own email and phone for your company&apos;s government logins.</li>
          <li>No written list of what is not included.</li>
        </ul>

        <h2 id="fee" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Our fee</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Position</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company registration for a foreign owner</th><td className="border border-gray-300 p-3">USD 750 to 1,000, fixed in writing</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Included</th><td className="border border-gray-300 p-3">Name, incorporation, PAN, TAN, bank account support, share issue, share certificates, FC-GPR, government fees and stamp duty for share capital up to ₹10 lakh</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Not included</th><td className="border border-gray-300 p-3">Notary, apostille and courier in your country; resident director; registered office; work after registration</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Monthly accounting, if you want it</th><td className="border border-gray-300 p-3">From USD 240 a month</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Read the <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">full cost breakdown</Link>.</p>

        <h2 id="proof" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Work you can read about</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>We <Link href="/case-studies/us-longevity-company-india-subsidiary-14-days" className="text-blue-800 font-semibold hover:underline">incorporated an Indian subsidiary for a US company in 14 days</Link>.</li>
          <li>We <Link href="/case-studies/us-saas-captive-centre-india" className="text-blue-800 font-semibold hover:underline">ran finance and HR for a US software company&apos;s Indian team of more than 40 people</Link>.</li>
          <li>We <Link href="/case-studies/china-subsidiary-fema-compounding" className="text-blue-800 font-semibold hover:underline">compounded 14 foreign exchange breaches with the RBI</Link> for a Chinese-owned company.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">The offices are in <Link href="/contact" className="text-blue-800 font-semibold hover:underline">New Delhi and Gurugram</Link>. Because registration is online, we work with companies in every state.</p>

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who we are not right for</h2>
        <p className="text-gray-600 leading-relaxed mb-4">If all the owners live in India and you only need a simple company at the lowest price, an online portal may suit you better. Our work is for owners outside India, and for companies in India with foreign shareholders.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Talk to a Company Registration Consultant"} description={"One free call with a Chartered Accountant. You get the structure, the timeline and a fixed fee in writing."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment", "fema-reporting"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Institute of Chartered Accountants of India", href: "https://www.icai.org/" },
          { label: "Institute of Company Secretaries of India", href: "https://www.icsi.edu/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Talk to a Company Registration Consultant"} description={"One free call with a Chartered Accountant. You get the structure, the timeline and a fixed fee in writing."} />
    </main>
  )
}
