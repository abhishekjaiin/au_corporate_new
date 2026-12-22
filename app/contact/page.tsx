import Image from "next/image"
import Link from "@/components/SiteLink"
import { ASSOCIATE_CITIES, MESSAGING, OFFICES, PARTNER_FIRMS } from "@/lib/site"
import { MessagingIcon } from "@/components/MessagingIcon"
import { Breadcrumb } from "@/components/Breadcrumb"
import { InquiryForm } from "@/components/InquiryForm"
import { FaqAccordion } from "@/components/FaqAccordion"
import {
  Mail,
  MapPin,
  Calendar,
  Phone,
} from "lucide-react"

const GOLD = "#facc15"

const contactInfo = [
  {
    icon: Calendar,
    title: "Book a Call",
    description: "Schedule a 30-minute consultation directly",
    value: "Pick a time that works for you",
    href: "https://cal.com/abhishek-jaiin-ybbklq/30min",
    external: true,
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Our team will respond within 24 hours",
    value: "partner@theaucorp.com",
    href: "mailto:partner@theaucorp.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak with our team directly",
    value: "+91-9999010513",
    href: "tel:+919999010513",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "New Delhi (HQ) & Gurugram",
    value: "See office addresses",
    href: "#offices",
  },
]

const offices = [
  {
    region: "India (HQ)",
    city: "New Delhi",
    address: OFFICES.newDelhi.lines,
  },
  {
    region: "India",
    city: "Gurugram",
    address: OFFICES.gurugram.lines,
  },
]

const faqs = [
  {
    q: "How quickly will I hear back?",
    a: "Our team typically responds to email and form enquiries within 24 hours on business days. If you'd rather talk sooner, use the Book a Call link above to pick a slot directly.",
  },
  {
    q: "Is the initial consultation free?",
    a: "Yes — the 30-minute call is a no-obligation conversation to understand what you're trying to do and point you toward the right next step, whether that's incorporation, compliance, or ongoing advisory support.",
  },
  {
    q: "I'm not based in India — can we still schedule a call?",
    a: "Yes. We regularly work with clients across the US, UK, Singapore, Australia, Germany, Japan and the UAE, and can schedule around your time zone — just note your preferred time when you book or in your message.",
  },
  {
    q: "What should I include in my enquiry?",
    a: "A short note on what you're looking to do — for example, incorporating a subsidiary, FEMA/RBI compliance support, or setting up a GCC — and roughly what stage you're at helps us route you to the right specialist faster.",
  },
]

const callTimes = [
  ["New York", "9:30 am (winter)", "8:00 pm"],
  ["London", "9:00 am (winter)", "2:30 pm"],
  ["Berlin", "10:00 am (winter)", "2:30 pm"],
  ["Dubai", "11:00 am", "12:30 pm"],
  ["Singapore", "2:30 pm", "12:00 noon"],
  ["Tokyo", "3:30 pm", "12:00 noon"],
  ["Sydney", "5:00 pm (summer)", "11:30 am"],
]

export default function ContactPage() {
  return (
    <div className="min-h-screen">

      <Breadcrumb items={[{ label: "Contact" }]} />

      {/* HERO */}
      <section className="px-4 py-12 text-center">
        <h1 className="text-4xl font-bold">
          Talk to Us About Your Company in India
        </h1>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          Tell us where your company is based and what you want to do in India. A Chartered Accountant replies within 24 hours on business days with the structure, the documents to prepare, a timeline and a fixed fee. The first call is free.
        </p>
      </section>

      {/* CONTACT INFO */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {contactInfo.map((info, index) => {
            const Icon = info.icon
            const content = (
              <>
                <Icon className="h-6 w-6 mb-3 text-gold" />
                <h2 className="font-semibold">{info.title}</h2>
                <p className="text-sm text-gray-500">{info.description}</p>
                <p className="text-sm font-medium mt-2">{info.value}</p>
              </>
            )

            return info.href ? (
              <a
                key={index}
                href={info.href}
                target={info.external ? "_blank" : undefined}
                rel={info.external ? "noopener noreferrer" : undefined}
                className="p-6 bg-white border rounded-xl hover:shadow-md transition block"
              >
                {content}
              </a>
            ) : (
              <div key={index} className="p-6 bg-white border rounded-xl">
                {content}
              </div>
            )
          })}

        </div>
      </section>

      {/* FORM + OFFICES */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12">

          {/* FORM */}
          <div id="inquiry-form" className="scroll-mt-24">
            <InquiryForm />
          </div>

          {/* OFFICES */}
          <div id="offices" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6">Our Offices</h2>

            <div className="space-y-4">
              {offices.map((o, index) => (
                <div key={index} className="p-4 border rounded-xl">
                  <h3 className="font-semibold">{o.region}</h3>
                  <p className="text-sm text-gray-600">{o.address}</p>
                </div>
              ))}
            </div>

            <h2 id="associates" className="text-2xl font-bold mt-10 mb-2 scroll-mt-24">Associates in Other Indian Cities</h2>
            <p className="text-sm text-gray-600 mb-3">Our associates in these cities do local work when a visit is needed. You deal with our team throughout.</p>
            <ul className="flex flex-wrap gap-2">
              {ASSOCIATE_CITIES.map((c) => (
                <li key={c.city}>
                  <Link href={c.href} className="inline-block px-4 py-2.5 border rounded-xl text-sm font-semibold text-blue-800 hover:underline">{c.city}</Link>
                </li>
              ))}
            </ul>

            <h2 id="partner-firms" className="text-2xl font-bold mt-10 mb-2 scroll-mt-24">Our Partner Firms</h2>
            <p className="text-sm text-gray-600 mb-4">Independent firms we work with outside India. Contact us first and we will bring them in.</p>
            <ul className="space-y-4">
              {PARTNER_FIRMS.map((p) => (
                <li key={p.name} className="p-4 border rounded-xl">
                  <h3 className="font-semibold">{p.location}</h3>
                  <p className="text-sm text-gray-600">
                    <Link href={p.href} className="font-semibold text-blue-800 hover:underline">{p.name}</Link>: {p.helps}
                  </p>
                </li>
              ))}
            </ul>

            <h2 id="call-times" className="text-2xl font-bold mt-10 mb-4 scroll-mt-24">Call Times That Work for You</h2>
            <p className="text-sm text-gray-600 mb-4">
              India is on one time zone all year. These slots fall in our working day or evening.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm">
                <thead className="bg-[#081a42] text-white">
                  <tr>
                    <th scope="col" className="border border-gray-300 p-2.5 text-left">Your city</th>
                    <th scope="col" className="border border-gray-300 p-2.5 text-left">Your time</th>
                    <th scope="col" className="border border-gray-300 p-2.5 text-left">New Delhi</th>
                  </tr>
                </thead>
                <tbody>
                  {callTimes.map(([city, local, delhi]) => (
                    <tr key={city} className="even:bg-gray-50">
                      <th scope="row" className="border border-gray-300 p-2.5 text-left font-semibold">{city}</th>
                      <td className="border border-gray-300 p-2.5">{local}</td>
                      <td className="border border-gray-300 p-2.5">{delhi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-600">
              Daylight saving moves New York, London, Berlin and Sydney by one hour for part of the year; the booking page always shows your own time.
            </p>

            <h2 id="messaging" className="text-2xl font-bold mt-10 mb-4 scroll-mt-24">Message Us</h2>
            <p className="text-sm text-gray-600 mb-4">
              Reach our team on the messaging app you already use.
            </p>
            <ul className="grid grid-cols-2 gap-3 mb-6">
              {MESSAGING.map((m) => {
                const external = m.href.startsWith("http")
                return (
                  <li key={m.label}>
                    <a
                      href={m.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}
                      className="flex items-center gap-3 p-3 border rounded-xl text-sm hover:border-[#081a42] transition"
                    >
                      <MessagingIcon app={m.label} size={36} />
                      <span>
                        <span className="block font-semibold text-[#081a42]">{m.label}</span>
                        {"detail" in m && <span className="block text-gray-600">{m.detail}</span>}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
            <figure className="inline-block p-4 border rounded-xl">
              <Image
                src="/images/contact/dingtalk-qr.png"
                alt="DingTalk QR code to add AU Corporate (ID utsav92)"
                width={180}
                height={180}
                className="h-44 w-44"
              />
              <figcaption className="mt-2 text-center text-xs text-gray-600">Scan in DingTalk to add us</figcaption>
            </figure>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-gold-dark text-sm font-semibold uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl font-bold mt-4">Common Questions</h2>
          </div>
          <FaqAccordion faqs={faqs} />
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
      </section>

      {/* CTA */}
      <section className="py-16 text-center bg-gray-100">

        <h2 className="text-3xl font-bold mb-6">
          Need Immediate Assistance?
        </h2>

        <div className="flex flex-col sm:flex-row justify-center gap-4">

          <a
            href="mailto:partner@theaucorp.com"
            className="bg-yellow-400 text-black px-6 py-3 rounded-md inline-flex items-center justify-center"
          >
            Email Us
          </a>

          <a
            href="tel:+919999010513"
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md inline-flex items-center justify-center hover:border-yellow-400 transition"
          >
            Call +91-9999010513
          </a>

        </div>

        <p className="text-gray-500 text-sm mt-8">
          Not sure where to start? See our{" "}
          <Link href="/india-subsidiary-registration" className="text-gold-dark font-semibold hover:underline">
            India subsidiary registration
          </Link>{" "}
          page or the{" "}
          <Link href="/case-studies" className="text-gold-dark font-semibold hover:underline">
            case studies
          </Link>.
        </p>

      </section>

    </div>
  )
}
