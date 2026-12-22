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

const PAGE_URL = "https://www.theaucorp.com/import-export-code-india"

const toc = [
  { id: "need", label: "Do you need an IEC?" },
  { id: "apply", label: "How to apply" },
  { id: "renew", label: "The yearly update between April and June" },
  { id: "after", label: "What to do before your first shipment" },
  { id: "cost", label: "What you pay on an import: an example" },
  { id: "parent", label: "Buying from your own parent" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the fee for an IEC in India?", a: "The government fee is ₹500 for a new code. Confirming the details each year is free if nothing changed." },
  { q: "How long does it take to get an IEC?", a: "Often one or two working days once the form is complete, because the system checks the PAN and bank details online." },
  { q: "Is an IEC valid for life?", a: "It has no end date, but it is switched off if you skip the yearly update between 1 April and 30 June." },
  { q: "Can a foreign company get an IEC?", a: "Not without a presence in India. An Indian subsidiary or a registered branch can apply." },
  { q: "Is an IEC needed for software exports?", a: "Usually not. It is needed for goods, and for services only if you want a benefit under the Foreign Trade Policy." },
  { q: "Is the IEC number the same as the PAN?", a: "Yes. New codes use the company's PAN, but you still have to apply before you use it." },
]

const relatedCards = [
  { title: "Business setup in India", desc: "Licences for the first 90 days.", href: "/business-setup-in-india" },
  { title: "Manufacturing company setup", desc: "Plants, permits and incentives.", href: "/manufacturing-company-setup-in-india" },
  { title: "GST on exports and refunds", desc: "LUT and claims.", href: "/gst-lut-export-refund-india" },
  { title: "Bank account for a subsidiary", desc: "Needed before the IEC.", href: "/bank-account-for-indian-subsidiary" },
  { title: "Taxes a subsidiary pays", desc: "GST, income tax and duty in context.", href: "/taxes-for-indian-subsidiary" },
  { title: "India subsidiary registration", desc: "Create the importer first.", href: "/india-subsidiary-registration" },
]

export default function ImportExportCodeIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Import Export Code (IEC) for a Foreign-Owned Company"}
        description={"An Indian subsidiary needs an IEC before its first import or export of goods. Documents, the ₹500 fee, the April to June update and what customs asks next."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Import Export Code" }]} />

      <GuideHero
        eyebrow={"Import and export"}
        title={"Import Export Code (IEC) for a Foreign-Owned Company"}
        updated="22 December 2026"
        answer={<>An Import Export Code (IEC) is a 10-character number that an Indian company needs before it imports or exports goods. It is the same as the company&apos;s PAN. You apply online to the Directorate General of Foreign Trade (DGFT), pay ₹500 and often get it within a day or two. It does not expire, but you must confirm the details every year between April and June, or it is switched off. A company that only exports services usually does not need one.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="need" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Do you need an IEC?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your activity</th><th scope="col" className="border border-gray-300 p-3 text-left">IEC needed?</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Import machines, parts or finished goods to sell</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bring in one laptop or a sample by courier for the business</th><td className="border border-gray-300 p-3">Usually yes; ask the courier which clearance it will use</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Export goods</th><td className="border border-gray-300 p-3">Yes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Export software or services to the parent</th><td className="border border-gray-300 p-3">Usually no, unless you claim a benefit under the Foreign Trade Policy</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign company selling to an Indian buyer who imports the goods</th><td className="border border-gray-300 p-3">No. The Indian buyer uses its own IEC</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign parent shipping goods to its own Indian subsidiary</th><td className="border border-gray-300 p-3">The subsidiary needs it</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A foreign company cannot get an IEC for itself just to sell into India. Someone in India must be the importer. That is a common reason to <Link href="/company-registration-in-india" className="text-blue-800 font-semibold hover:underline">register a company</Link>.</p>

        <h2 id="apply" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to apply</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Have these ready: the company&apos;s PAN and certificate of incorporation, its address proof, a cancelled cheque or bank certificate, and a director&apos;s digital signature.</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Create an account on the DGFT website with the company&apos;s email and mobile number.</li>
          <li>Fill in the company, director, branch and bank details. The details must match the PAN record.</li>
          <li>Pay the ₹500 fee online.</li>
          <li>Sign with a digital signature or Aadhaar.</li>
          <li>Download the IEC certificate.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Open the company&apos;s <Link href="/bank-account-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">bank account</Link> first. Without it you cannot apply.</p>

        <h2 id="renew" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The yearly update between April and June</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Once a year, from <strong>1 April to 30 June</strong>, every holder logs in and confirms its details. This applies even if nothing changed.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Situation</th><th scope="col" className="border border-gray-300 p-3 text-left">What to do</th><th scope="col" className="border border-gray-300 p-3 text-left">Fee</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Nothing changed</th><td className="border border-gray-300 p-3">Confirm on the portal</td><td className="border border-gray-300 p-3">Free</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Address, director or bank changed</th><td className="border border-gray-300 p-3">Amend the IEC</td><td className="border border-gray-300 p-3">A small fee</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Update missed; IEC switched off</th><td className="border border-gray-300 p-3">Update it now and it becomes active again</td><td className="border border-gray-300 p-3">None for the update itself</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A switched-off IEC usually shows up when goods are already at the port. Each day there costs storage and demurrage. Put 1 April in the calendar.</p>

        <h2 id="after" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What to do before your first shipment</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Register your bank branch code</strong> (AD code) on the customs portal, ICEGATE. Each port needs it for exports.</li>
          <li><strong>Add the IEC to your GST registration</strong>, so that tax paid at the port shows up as credit.</li>
          <li><strong>Find the tariff code</strong> for each product. It decides the duty and the licences.</li>
          <li><strong>Check product rules.</strong> Electronics, toys, steel and many other goods need Bureau of Indian Standards approval before they ship. Telecom, food, medical and wireless products have their own regulators.</li>
          <li><strong>Appoint a customs broker</strong> at your port.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Step 4 causes the longest delays. Some approvals take months and involve a check of the factory abroad.</p>

        <h2 id="cost" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What you pay on an import: an example</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Goods with a customs value of ₹10 lakh, basic duty of 10% and GST of 18%:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Step</th><th scope="col" className="border border-gray-300 p-3 text-left">Amount</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Basic customs duty at 10%</th><td className="border border-gray-300 p-3">₹1,00,000</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Social welfare surcharge, 10% of the duty</th><td className="border border-gray-300 p-3">₹10,000</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Value for GST</th><td className="border border-gray-300 p-3">₹11,10,000</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST at 18%</th><td className="border border-gray-300 p-3">₹1,99,800</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><strong>Paid at the port</strong></th><td className="border border-gray-300 p-3"><strong>₹3,09,800</strong></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Claimed back later as GST credit</th><td className="border border-gray-300 p-3">₹1,99,800</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold"><strong>Real cost of duty</strong></th><td className="border border-gray-300 p-3"><strong>₹1,10,000</strong></td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Your rate depends on the product and its country of origin. A trade agreement can bring the basic duty down with the right certificate of origin.</p>

        <h2 id="parent" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Buying from your own parent</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Customs looks more closely when buyer and seller belong to one group. A special valuation branch may ask how the price was set, and add a deposit while it checks.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Use the same price story for customs and for <Link href="/usa-to-india/transfer-pricing" className="text-blue-800 font-semibold hover:underline">transfer pricing</Link>. A low price saves duty but raises profit tax questions, and a high price does the reverse.</li>
          <li>Pay for imports on time through the bank and give it the import papers, so the entry closes in the RBI&apos;s system.</li>
          <li>Factories should also read <Link href="/manufacturing-company-setup-in-india" className="text-blue-800 font-semibold hover:underline">manufacturing company setup</Link>.</li>
        </ul>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Shipping Goods to India for the First Time?"} description={"Tell us the product, the country of origin and the port. We will register the importer and list the approvals to get before the goods leave."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["cgst", "igst"]} />
        <GuideSources sources={[
          { label: "Directorate General of Foreign Trade", href: "https://www.dgft.gov.in/" },
          { label: "ICEGATE customs portal", href: "https://www.icegate.gov.in/" },
          { label: "RBI: Export and Import of Goods and Services Regulations, 2026", href: "https://www.rbi.org.in/Scripts/BS_FemaNotifications.aspx?Id=13277" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Shipping Goods to India for the First Time?"} description={"Tell us the product, the country of origin and the port. We will register the importer and list the approvals to get before the goods leave."} />
    </main>
  )
}
