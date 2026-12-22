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
import { GuideCountryContext } from "@/components/guide/GuideCountryContext"

const PAGE_URL = "https://www.theaucorp.com/japan-to-india/incorporation-process"
const PARENT_URL = "https://www.theaucorp.com/japan-to-india"

const toc = [
  { id: "country-specific", label: "What's different for Japanese companies" },
  { id: "phases", label: "Three phases, two countries" },
  { id: "what-must-be-filed-after-the-certificate-of-incorporation", label: "What must be filed after the certificate of incorporation?" },
  { id: "japan-docs", label: "Phase 1: the Japanese document set" },
  { id: "india-filing", label: "Phase 2: the Indian filing" },
  { id: "post", label: "Phase 3: from certificate to operating company" },
  { id: "timing", label: "Keeping to 4 to 6 weeks" },
  { id: "spice-detail", label: "Inside the SPICe+ filing" },
  { id: "din", label: "DIN and digital signatures for Japanese directors" },
  { id: "first-90-days", label: "The first 90 days after incorporation" },
  { id: "office", label: "Registered office and state" },
  { id: "jp-name", label: "Choosing the company name" },
  { id: "jp-documents-tips", label: "Preparing Japanese documents without delays" },
  { id: "how-we-help", label: "How AU Corporate handles this" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How long does it take to incorporate an Indian subsidiary from Japan?", a: "Typically 4 to 6 weeks from the day the apostilled Japanese documents reach India, with the SPICe+ filing itself taking 7 to 15 working days." },
  { q: "Which Japanese documents are needed?", a: "A certificate of registered matters, the articles of incorporation, a board or member resolution and identity documents for the directors, with certified English translations." },
  { q: "Who apostilles Japanese documents?", a: "The Ministry of Foreign Affairs of Japan. Private documents are notarised and certified by the Legal Affairs Bureau first." },
  { q: "Do Japanese directors need to come to India?", a: "No. Their digital signatures are issued on apostilled passports and translated address proofs, and they sign electronically." },
  { q: "Does a Japanese company need government approval?", a: "Not in most sectors. Press Note 3 does not apply to Japan, so the Automatic Route is available unless the sector requires approval." },
  { q: "What comes after the Certificate of Incorporation?", a: "Bank account opening, the capital remittance, share allotment within 60 days, FC-GPR within 30 days of allotment, the first auditor and INC-20A." },
  { q: "Can the Indian forms be prepared before the documents arrive?", a: "Yes. Running the Indian drafting in parallel with the Japanese document steps is the main way to keep to the timeline." },
  { q: "What causes most delays?", a: "Name mismatches between Japanese documents and passports, expired certificates, and the internal approval of the capital remittance." },
  { q: "What are the MOA and AOA?", a: "The memorandum states the company's objects; the articles are its internal rules. Both are filed with SPICe+." },
  { q: "How long does incorporation from Japan take?", a: "About 4 to 6 weeks once the Japanese documents reach India, plus the time needed in Japan for notarisation, certification and the MOFA apostille." },
  { q: "Can a GK incorporate an Indian company?", a: "Yes. A godo kaisha can be the shareholder, with its own registered matters certificate and resolution." },
  { q: "Why do Japanese companies set up subsidiaries in India?", a: "Mainly for engineering and IT talent, a large domestic market, manufacturing under India's incentive schemes, and as a second base in Asia alongside existing operations in China or Southeast Asia." },
  { q: "Which Indian cities do Japanese companies usually choose?", a: "Delhi NCR (Gurugram and Noida), Bengaluru, Chennai, Pune and Ahmedabad are common, often near Japanese industrial townships, schools and community services." },
  { q: "Does India have a trade agreement with Japan?", a: "Yes. The India-Japan Comprehensive Economic Partnership Agreement has been in force since 1 August 2011 and reduces tariffs on many goods traded between the two countries." },
  { q: "Is government approval needed for a Japanese company to invest in India?", a: "Not in most sectors. Investment is under the Automatic Route, and Press Note 3 applies only to investors linked to countries sharing a land border with India." },
  { q: "Can a Japanese company test India before forming a subsidiary?", a: "Yes, through a liaison office for representation and market study, or an employer of record for a small team, before committing to a full entity." },
  { q: "What should a Japanese head office decide before approving India?", a: "The activity of the Indian company, who will sit in India as the resident director, the first-round capital, and how profits will return to Japan." },
  { q: "Can a Japanese company enter India with an Indian partner?", a: "Yes. A joint venture company with an Indian partner is common in manufacturing and distribution; the shareholders' agreement sets board seats, funding and exit rights." },
  { q: "Is English accepted for Indian filings?", a: "Yes. Indian company law filings are in English, so Japanese documents need certified English translations." },
  { q: "Can a company seal or hanko be used in India?", a: "Indian companies are not required to use a common seal, and filings are signed with digital signatures rather than seals." },
  { q: "Can the parent's articles of incorporation be used for the Indian company?", a: "No. The Indian company has its own memorandum and articles under the Companies Act, 2013, though reserved matters can mirror group policy." },
  { q: "Which banks do Japanese subsidiaries use in India?", a: "Many use Japanese banks with Indian branches, such as MUFG, SMBC and Mizuho, alongside Indian banks for local payments." },
  { q: "Which registrations follow incorporation?", a: "GST if the business requires it, provident fund and ESI as headcount grows, professional tax in some states, and shops and establishments registration." },
  { q: "Does the subsidiary need an office before incorporation?", a: "It needs a registered office address with proof; a virtual or serviced office can be used until permanent premises are leased." },
  { q: "What is a TAN?", a: "The tax deduction account number, issued at incorporation, used to deduct and deposit tax on salaries and payments." },
  { q: "Do Japanese CFC rules affect an Indian subsidiary?", a: "They must be tested each year, but at Indian tax rates an operating subsidiary rarely triggers Japanese CFC income." },
  { q: "Can losses be carried forward in India?", a: "Business losses can generally be carried forward for eight years, subject to filing the return on time." },
  { q: "Can the Indian company be merged with another group company?", a: "Yes, through a tribunal-approved scheme, or the fast-track route for a holding company and its wholly owned subsidiary." },
  { q: "How long does closing an Indian subsidiary take?", a: "Strike-off usually takes three to six months after filing; voluntary liquidation takes longer because assets and creditors must be settled." },
  { q: "How long does bank account opening take?", a: "Usually one to three weeks after incorporation, depending on the bank's KYC on the Japanese parent." },
]

const relatedCards = [
  { title: "Documents and Apostille from Japan", desc: "The Japanese document steps in detail.", href: "/japan-to-india/documents-and-apostille" },
  { title: "Resident Director Rules", desc: "Choosing the director who meets the 182-day test.", href: "/japan-to-india/resident-director" },
  { title: "Funding and FC-GPR", desc: "Capital remittance and reporting.", href: "/japan-to-india/funding-fema-fc-gpr" },
  { title: "Common Mistakes", desc: "Where Japanese parents usually lose time.", href: "/japan-to-india/common-mistakes" },
]

export default function IncorporationProcessPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline="Incorporation Process for a Japanese-Owned Indian Subsidiary, Step by Step"
        description="The eight steps to incorporate a wholly owned subsidiary in India from Japan: forms, order of steps, typical 4 to 6 week timeline and first 90 days."
        datePublished="2026-10-20"
        dateModified="2026-12-22"
        isPartOfUrl={PARENT_URL}
        inLanguage="en-JP"
      />

      <Breadcrumb
        items={[
          { label: "Blog", href: "/blog" },
          { label: "India Entry Services for Japanese Companies", href: "/japan-to-india" },
          { label: "Incorporation Process for an Indian Subsidiary, Step by Step" },
        ]}
      />

      <GuideHero
        eyebrow="Enter: incorporation"
        title="Incorporation Process for a Japanese-Owned Indian Subsidiary, Step by Step"
        updated="22 December 2026"
        answer={
          <>
          Incorporating an Indian subsidiary from Japan typically takes 4 to 6 weeks from the day the apostilled Japanese documents reach India. The longest part is usually in Japan: the notary, Legal Affairs Bureau certification and MOFA apostille, followed by certified translation. The Indian filing itself, through SPICe+, takes 7 to 15 working days, after which the bank account, capital remittance and FC-GPR complete the setup.
          </>
        }
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <p className="mb-8">
          <Link href="/japan-to-india" className="text-blue-800 font-semibold hover:underline">
            &larr; Back to India Entry Services for Japanese Companies
          </Link>
        </p>

        <GuideCountryContext country="japan" topic="incorporation-process" />

        <h2 id="key-facts" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Key facts</h2>
        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <tbody>
              {[
                ["Typical timeline", "4 to 6 weeks from receipt of the apostilled documents in India"],
                ["Indian filing", "SPICe+ with the Ministry of Corporate Affairs, including name, DIN, PAN and TAN"],
                ["Japanese parent documents", "Certificate of registered matters, articles of incorporation and a board or member resolution"],
                ["Authentication", "Notary and Legal Affairs Bureau certification for private documents, then MOFA apostille"],
                ["Translation", "Certified English translation of every Japanese document"],
                ["Route", "Automatic Route in most sectors; Press Note 3 does not apply to Japan"],
              ].map(([k, v]) => (
                <tr key={k} className="odd:bg-secondary/30">
                  <th scope="row" className="border border-gray-300 p-3 text-left font-semibold text-[#081a42] w-1/3 align-top">{k}</th>
                  <td className="border border-gray-300 p-3 align-top">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="phases" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Three phases, two countries</h2>
        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white">
              <tr>
                <th scope="col" className="border border-gray-300 p-3 text-left">Phase</th>
                <th scope="col" className="border border-gray-300 p-3 text-left">Where</th>
                <th scope="col" className="border border-gray-300 p-3 text-left">Typical time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1. Japanese document set</th>
                <td className="border border-gray-300 p-3">Japan: notary, Legal Affairs Bureau, MOFA, translator</td>
                <td className="border border-gray-300 p-3">1 to 3 weeks</td>
              </tr>
              <tr className="bg-gray-50">
                <th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2. Indian incorporation filing</th>
                <td className="border border-gray-300 p-3">India: DSC, name, SPICe+</td>
                <td className="border border-gray-300 p-3">7 to 15 working days</td>
              </tr>
              <tr>
                <th scope="row" className="border border-gray-300 p-3 text-left font-semibold">3. Bank, capital and reporting</th>
                <td className="border border-gray-300 p-3">India and Japan: account opening, remittance, allotment, FC-GPR</td>
                <td className="border border-gray-300 p-3">2 to 4 weeks</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h2 id="what-must-be-filed-after-the-certificate-of-incorporation" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What must be filed after the certificate of incorporation?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Three deadlines start at incorporation: appoint the first auditor within 30 days (section 139(6)), issue share certificates within two months (section 56(4)) and file Form INC-20A within 180 days, after the subscribers have paid for their shares (section 10A). Until INC-20A is filed the company cannot start business or borrow.
        </p>
        <p className="text-gray-600 leading-relaxed mb-10">
          For a Japanese parent the money is the usual cause of delay. The KK or GK that subscribes must pay for the shares from its own bank account, and only then can Form INC-20A be filed.
        </p>

        <h2 id="japan-docs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Phase 1: the Japanese document set</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-10">
          <li>Order a fresh certificate of registered matters (tokibo tohon) from the Legal Affairs Bureau.</li>
          <li>Prepare the board or member resolution approving the investment, naming the authorised signatory and the nominee shareholder.</li>
          <li>Have private documents notarised and certified by the Legal Affairs Bureau, then apostilled by the Ministry of Foreign Affairs.</li>
          <li>Arrange certified English translations, keeping names exactly as in passports and the registry.</li>
          <li>Apostille the passports and translated address proofs of Japanese directors for their digital signatures.</li>
        </ul>
        <p className="text-gray-600 leading-relaxed mb-10">
          MOFA expects official documents to be issued within three months of the apostille application, and its Tokyo desk works by appointment, so order the certificate only when the rest of the set is ready.
        </p>
        <h2 id="india-filing" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Phase 2: the Indian filing</h2>
        <ol className="list-decimal pl-6 space-y-3 text-gray-700 mb-10">
          <li>Obtain Digital Signature Certificates for the directors and the subscriber&apos;s signatory.</li>
          <li>Reserve the company name through SPICe+ Part A, or within the combined filing.</li>
          <li>File SPICe+ Part B with the memorandum and articles, director details, registered office proof and the Japanese documents.</li>
          <li>Receive the Certificate of Incorporation with the company identification number, PAN and TAN.</li>
        </ol>
        <h2 id="post" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Phase 3: from certificate to operating company</h2>
        <ol className="list-decimal pl-6 space-y-3 text-gray-700 mb-10">
          <li>Open the bank account; the bank completes KYC on the Japanese parent and the directors.</li>
          <li>The parent remits the share capital in yen or US dollars; the bank issues the FIRC.</li>
          <li>Allot shares within 60 days and file FC-GPR within 30 days of allotment.</li>
          <li>Appoint the first auditor within 30 days of incorporation.</li>
          <li>File the commencement of business declaration (INC-20A) within 180 days.</li>
          <li>Register for GST, provident fund, ESI and professional tax as the business requires.</li>
        </ol>
        <h2 id="timing" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Keeping to 4 to 6 weeks</h2>
        <p className="text-gray-600 leading-relaxed mb-10">
          Most delays come from three places: a Japanese document that has to be re-apostilled because of a name mismatch, the internal approval for the capital remittance, and bank KYC on the parent. Preparing the Indian forms while the Japanese documents are in progress, and approving the capital at the same time as the incorporation, keeps the timeline intact.
        </p>
        <h2 id="spice-detail" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Inside the SPICe+ filing</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Element</th><th scope="col" className="border border-gray-300 p-3 text-left">What it is</th><th scope="col" className="border border-gray-300 p-3 text-left">Japanese point</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Part A</th><td className="border border-gray-300 p-3">Reserves up to two names for 20 days</td><td className="border border-gray-300 p-3">Avoid names close to existing Indian companies or trademarks</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Part B</th><td className="border border-gray-300 p-3">Office, capital, subscribers, directors, DIN for up to three directors</td><td className="border border-gray-300 p-3">Names must match the passport romanisation exactly</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">e-MOA</th><td className="border border-gray-300 p-3">Memorandum of association: the company&apos;s objects</td><td className="border border-gray-300 p-3">Describe the Indian activity, not the whole group&apos;s</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">e-AOA</th><td className="border border-gray-300 p-3">Articles of association: internal rules</td><td className="border border-gray-300 p-3">Add matters reserved for the Japanese head office</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">AGILE-PRO-S</th><td className="border border-gray-300 p-3">GST, provident fund, ESI, professional tax and bank account</td><td className="border border-gray-300 p-3">GST may wait until supplies begin</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-600 leading-relaxed mb-4">
          PAN and TAN come with the certificate of incorporation, which carries the corporate identity number.
        </p>

        <h2 id="din" className="text-2xl font-bold text-gray-900 mt-12 mb-4">DIN and digital signatures for Japanese directors</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Each director needs a Director Identification Number (DIN) and a digital signature certificate. For up to three directors the DIN is allotted through SPICe+; later directors apply separately. The DIN stays with the person for life, so Japanese directors who later join other Indian boards reuse it.
        </p>

        <h2 id="first-90-days" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The first 90 days after incorporation</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>First board meeting within 30 days, appointing the first auditor.</li>
          <li>Bank account opened; capital remitted by the shareholder named in the documents.</li>
          <li>Shares allotted within 60 days; FC-GPR within 30 days of allotment.</li>
          <li>Commencement of business declaration (INC-20A) within 180 days.</li>
          <li>Share certificates to subscribers within two months.</li>
          <li>Shops and establishments, provident fund and ESI registrations as staff join.</li>
        </ol>
        <h2 id="office" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Registered office and state</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          The registered office decides the state of incorporation, the Registrar and the stamp duty. Japanese companies often start in Bengaluru, Chennai, Gurugram, Pune or Mumbai, close to suppliers and talent. Without premises, a registered office service is enough for incorporation; the proof is a utility bill not older than two months and the owner&apos;s consent. Moving within the same city later is a simple filing.
        </p>
        <h2 id="jp-name" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Choosing the company name</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Most Japanese groups use the group name, a descriptive word and India Private Limited. Names too close to existing companies or trademarks are rejected.
        </p>




        <h2 id="jp-documents-tips" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Preparing Japanese documents without delays</h2>
        <p className="text-gray-700 mb-4">Japanese corporate documents need English translations, and the translated names must match the passports and the Indian filings exactly. Ask the notary and the Legal Affairs Bureau for documents in the order the apostille office needs them, and allow time for the apostille from the Ministry of Foreign Affairs. Check the romanisation of each director&apos;s name against the passport before anything is notarised, because a single difference can mean redoing the whole set.</p>
        <p className="text-gray-700 mb-4">If the parent&apos;s representative director signs documents in Japan, check whether a company seal impression or a signature is expected for each document, and make sure the notary certifies whichever is used. Indian authorities expect the documents to be consistent, so mixing seals and signatures across the set can lead to questions.</p>
        <p className="text-gray-700 mb-4">Ask the notary to confirm this before the appointment.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate handles this</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          We send a Japanese-specific document checklist, prepare the Indian forms in parallel, file SPICe+, open the bank account and complete the post-incorporation filings.
        </p>
        <p className="text-gray-600 leading-relaxed mb-10">
          Related services: <Link href="/india-subsidiary-registration" className="text-blue-800 font-semibold hover:underline">India subsidiary registration</Link> and <Link href="/fema-rbi-compliance" className="text-blue-800 font-semibold hover:underline">FEMA and RBI compliance</Link>.
        </p>

        <GuideServiceBox path="/japan-to-india/incorporation-process" />
        <GuideCTA
          title="Ready to incorporate in India from Japan?"
          description="Tell us your target date, and we will send the document checklist and a fixed quote."
        />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-6">Related Services and Resources</h2>
        <div className="mb-10">
          <GuideRelatedCards cards={relatedCards} />
        </div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["apostille", "foreign-investment", "fema-reporting", "companies", "social-security"]} />
        <GuideSources
          sources={[
            { label: "Ministry of Corporate Affairs", href: "https://www.mca.gov.in" },
            { label: "Ministry of Foreign Affairs of Japan: apostille", href: "https://www.mofa.go.jp/" },
            { label: "Reserve Bank of India", href: "https://www.rbi.org.in" },
          ]}
        />

        <p className="mt-6">
          <Link href="/japan-to-india" className="text-blue-800 font-semibold hover:underline">
            &larr; Back to India Entry Services for Japanese Companies
          </Link>
        </p>

        <p className="text-sm text-gray-500 mt-6">
          Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change
          often; confirm current requirements before acting.
        </p>
      </article>

      <GuideLeadForm
        title="Ready to Incorporate in India?"
        description="Tell us your sector, share capital and target date, and we'll reply with a SPICe+ document checklist for a Japanese parent and a fixed quote."
      />
    </main>
  )
}
