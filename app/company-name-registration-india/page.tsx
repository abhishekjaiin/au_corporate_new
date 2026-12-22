import Link from "@/components/SiteLink"
import { RuleSources } from "@/components/guide/RuleSources"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/company-name-registration-india"

const toc = [
  { id: "check", label: "Check a name in four searches" },
  { id: "build", label: "How to build a name that passes" },
  { id: "parent", label: "Using your parent company's name" },
  { id: "words", label: "Words that need permission or are refused" },
  { id: "reject", label: "Why names are rejected" },
  { id: "after", label: "After the name is approved" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How do I check if a company name is available in India?", a: "Use the name search on the Ministry of Corporate Affairs portal, then check the trademark register for your class of goods or services." },
  { q: "How many names can I propose?", a: "Up to two in one SPICe+ Part A application, in order of preference." },
  { q: "Can an Indian subsidiary use the foreign parent's name?", a: "Usually yes, with a word such as \"India\" added and the parent's written consent, if no other company or trademark owner has the name." },
  { q: "Can I use a name approved for an LLP to register a company?", a: "Do not plan on it. Apply for the name under the type you will register." },
  { q: "Can I change the company name later?", a: "Yes, with a shareholders' resolution and the Registrar's approval. Banks, tax offices and customers must then be told." },
  { q: "Does company name registration protect my brand?", a: "No. It only blocks the same company name. Register a trademark to protect the brand." },
]

const relatedCards = [
  { title: "Company incorporation process", desc: "What comes after the name.", href: "/company-incorporation-in-india" },
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "India subsidiary registration", desc: "We check and file the name for you.", href: "/india-subsidiary-registration" },
  { title: "Documents checklist", desc: "Have these ready first.", href: "/documents-required-to-register-subsidiary-in-india" },
  { title: "Trademark registration", desc: "Protect the brand, not just the company name.", href: "/trademark-registration-india" },
]

export default function CompanyNameRegistrationIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Name Check and Registration in India"}
        description={"How to check and reserve a company name in India: where to search, how to use a foreign parent's name, words that need approval and why names are rejected."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Name Check" }]} />

      <GuideHero
        eyebrow={"Company name check"}
        title={"Company Name Check and Registration in India"}
        updated="22 December 2026"
        answer={<>Search the name on the Ministry of Corporate Affairs portal, then on the trademark register, and only then apply in SPICe+ Part A. You can propose up to two names. The name must not be the same as, or too close to, an existing company, LLP or trademark. A foreign parent can normally use its own name with &quot;India&quot; added, if nobody else has it and the parent gives its consent.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="check" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Check a name in four searches</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Company register.</strong> Use the name search on the Ministry&apos;s portal. It covers companies and LLPs.</li>
          <li><strong>Trademark register.</strong> Search the class for your goods or services. A registered mark can block a name that is free on the company register.</li>
          <li><strong>Web domain.</strong> Check the .in and .com addresses.</li>
          <li><strong>Plain web search.</strong> Look for a known business that trades under the name without a company.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Search for the sound as well as the spelling. &quot;Kwality&quot; and &quot;Quality&quot; can be treated as the same name.</p>

        <h2 id="build" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to build a name that passes</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A safe name has three parts:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Part</th><th scope="col" className="border border-gray-300 p-3 text-left">Example</th><th scope="col" className="border border-gray-300 p-3 text-left">Job</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A distinctive word</th><td className="border border-gray-300 p-3">Zentora</td><td className="border border-gray-300 p-3">Sets you apart</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">What you do</th><td className="border border-gray-300 p-3">Software</td><td className="border border-gray-300 p-3">Shows the activity</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Legal ending</th><td className="border border-gray-300 p-3">Private Limited</td><td className="border border-gray-300 p-3">Required by law</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A made-up word passes more often than two common words. Adding &quot;New&quot;, &quot;Shri&quot; or a number to an existing name does not make it different.</p>

        <h2 id="parent" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Using your parent company&apos;s name</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Most subsidiaries want the group name. It usually works if you:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>add &quot;India&quot; or an Indian place: *Zentora India Private Limited*;</li>
          <li>attach a board resolution or consent letter from the parent;</li>
          <li>attach the trademark certificate, if the group has one in India;</li>
          <li>explain the link between the companies in the remarks field.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">If an unrelated Indian company already has the name, the parent&apos;s fame abroad does not decide the matter. You may need its consent, a different first word, or trademark advice.</p>

        <h2 id="words" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Words that need permission or are refused</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Words</th><th scope="col" className="border border-gray-300 p-3 text-left">Position</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bank, Insurance, Stock Exchange, Mutual Fund</th><td className="border border-gray-300 p-3">Need approval from the regulator</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">National, Union, Central, Federal, President</th><td className="border border-gray-300 p-3">Restricted; may need government approval</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Government, Ministry, or any hint of state support</th><td className="border border-gray-300 p-3">Not allowed without approval</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A country&apos;s name used alone</th><td className="border border-gray-300 p-3">Generally refused</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Offensive or misleading words</th><td className="border border-gray-300 p-3">Refused</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="reject" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why names are rejected</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>It is too close to an existing company or LLP.</li>
          <li>It matches a registered or pending trademark, and no consent is attached.</li>
          <li>It is only a general word, such as &quot;Software Solutions&quot;.</li>
          <li>The name suggests one business and the purpose clause says another.</li>
          <li>The parent&apos;s consent is missing.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">A rejection does not stop you. You can correct the application or apply again with new names. Prepare three names, not one.</p>

        <h2 id="after" className="text-2xl font-bold text-gray-900 mt-12 mb-4">After the name is approved</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The approval letter shows the last date to file the incorporation. The time is short, so have the parent&apos;s documents ready before you apply. If they are still being apostilled, wait. The Ministry published draft changes to the name rules in April 2026, so we check the current rule and time limit before each filing.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">A company name is not a trademark</h3>

        <p className="text-gray-600 leading-relaxed mb-4">Company registration stops another company from taking the same company name. It does not give you the right to stop others using it as a brand. File a <Link href="/trademark-registration-india" className="text-blue-800 font-semibold hover:underline">trademark in India</Link> for that, ideally before you announce the Indian company.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Send Us Three Names"} description={"We will check them against companies, LLPs and trademarks and tell you which one to file."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Indian trademark office", href: "https://ipindia.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Send Us Three Names"} description={"We will check them against companies, LLPs and trademarks and tell you which one to file."} />
    </main>
  )
}
