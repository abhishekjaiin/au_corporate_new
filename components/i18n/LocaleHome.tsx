import type { Metadata } from "next"
import { Building2, Calculator, FileCheck, Landmark, Scale, Users } from "lucide-react"
import Link from "@/components/SiteLink"
import { FaqAccordion } from "@/components/FaqAccordion"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { Button } from "@/components/ui/button"
import { homeAlternates } from "@/lib/i18n/home-alternates"
import type { LocaleHomeData } from "@/lib/i18n/pages/home"
import { UI } from "@/lib/i18n/ui"

const SITE = "https://www.theaucorp.com"
const CALL = "https://cal.com/abhishek-jaiin-ybbklq/30min"
const ICONS = [Building2, FileCheck, Landmark, Calculator, Scale, Users]
const H2 = "text-balance [word-break:auto-phrase] text-center font-heading text-3xl font-bold text-[#0E1B4D]"

export function localeHomeMetadata(home: LocaleHomeData): Metadata {
  const { title, description, locale } = home
  return {
    title: { absolute: title },
    description,
    alternates: homeAlternates(locale),
    openGraph: {
      type: "website",
      siteName: "AU Corporate",
      title,
      description,
      url: `${SITE}/${locale}`,
      locale: home.ogLocale,
      images: [{ url: `${SITE}/og?title=${encodeURIComponent(home.hero.h1)}`, width: 1200, height: 630, alt: home.hero.h1 }],
    },
    twitter: { card: "summary_large_image", title, description },
  }
}

/** Translated home page. Follows the layout of the English one in app/page.tsx. */
export function LocaleHome({ home }: { home: LocaleHomeData }) {
  const ui = UI[home.locale]
  const url = `${SITE}/${home.locale}`
  const org = { "@id": `${SITE}/#organization` }
  const english = (en?: boolean) => (en ? { hrefLang: "en" } : {})
  const mark = (en?: boolean) => en && <span className="font-normal text-gray-500"> ({home.inEnglish})</span>
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: home.title, description: home.description, inLanguage: home.locale, about: org, publisher: org },
      { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: home.locale, mainEntity: home.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  }

  return (
    <div lang={home.locale} className={`min-h-screen overflow-x-hidden ${home.locale === "ja" ? "[line-break:strict]" : ""}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-[#0E1B4D] px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-16 lg:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
          <div className="min-w-0">
            <h1 className={`max-w-3xl text-balance [word-break:auto-phrase] font-heading text-3xl font-bold leading-tight text-white sm:text-5xl ${home.locale === "de" ? "hyphens-auto sm:hyphens-manual" : ""}`}>{home.hero.h1}</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">{home.hero.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="bg-[#FFD21F] font-bold text-[#0E1B4D] hover:bg-[#F2B705]">
                <a href={CALL} target="_blank" rel="noreferrer">{home.hero.call}</a>
              </Button>
              <Button asChild variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
                <Link href={home.hero.guide.href}>{home.hero.guide.label}</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white p-6 shadow-2xl sm:p-8">
            <h2 className="mb-5 font-heading text-xl font-bold text-[#0E1B4D]">{home.hero.cardTitle}</h2>
            <ul className="space-y-3">
              {home.hero.services.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm font-medium text-[#243047]">
                  <span aria-hidden="true" className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFD21F] text-[10px] font-bold text-[#0E1B4D]">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b bg-white py-8 sm:py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x sm:divide-gray-200">
          {home.trust.map(([value, label]) => (
            <div key={value} className="px-3 text-center sm:px-5">
              <div className="font-heading text-lg font-bold text-[#0E1B4D] sm:text-xl">{value}</div>
              <div className="mt-1 text-xs leading-5 text-gray-600 sm:text-sm">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={H2}>{home.stages.h}</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-gray-600">{home.stages.text}</p>
          <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            <li className="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-0.5 bg-[#FFD21F] lg:block" aria-hidden="true" />
            {home.stages.steps.map((s, i) => (
              <li key={s.title} className="relative z-10 flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <span aria-hidden="true" className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FFD21F] bg-[#0E1B4D] font-heading text-sm font-bold text-white">0{i + 1}</span>
                <h3 className="font-heading text-lg font-bold text-[#0E1B4D]">{s.title}</h3>
                <span className="mt-2 self-start rounded bg-[#fef9c3] px-2 py-0.5 text-xs font-semibold text-[#713f12]">{s.timing}</span>
                <p className="mt-4 text-sm leading-6 text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-gray-100 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={H2}>{home.services.h}</h2>
          <p className="mx-auto mb-12 mt-4 max-w-2xl text-center text-gray-600">{home.services.text}</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.services.items.map((s, i) => {
              const Icon = ICONS[i]
              return (
                <Link key={s.href} href={s.href} {...english(s.en)} className="flex flex-col rounded-xl border bg-white p-6 transition hover:shadow-xl">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-yellow-50">
                    <Icon size={20} className="text-[#FFD21F]" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading font-semibold">{s.label}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">{s.text}</p>
                  <span className="mt-4 text-sm font-semibold text-blue">{home.services.more}{mark(s.en)} →</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={H2}>{home.structures.h}</h2>
          <p className="mx-auto mb-8 mt-4 max-w-3xl text-center text-gray-600">{home.structures.text}</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse border border-gray-300 text-sm">
              <thead className="bg-[#0E1B4D] text-white">
                <tr>{home.structures.head.map((h) => <th key={h} scope="col" className="border border-gray-300 p-3 text-left">{h}</th>)}</tr>
              </thead>
              <tbody>
                {home.structures.rows.map((r) => (
                  <tr key={r.href} className="odd:bg-white even:bg-gray-50">
                    <th scope="row" className="border border-gray-300 p-3 text-left font-semibold">
                      <Link href={r.href} {...english(r.en)} className="text-blue-800 hover:underline">{r.label}</Link>
                      {mark(r.en)}
                    </th>
                    {r.cells.map((c, i) => <td key={i} className="border border-gray-300 p-3">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={H2}>{home.clients.h}</h2>
          <p className="mb-10 mt-4 text-center text-gray-600">{home.clients.text}</p>
          <h3 className="mb-4 text-center text-sm font-semibold text-gray-600">{home.clients.countriesTitle}</h3>
          <div className="mb-12 flex flex-wrap justify-center gap-2.5">
            {home.clients.countries.map((c) => (
              <Link key={c.href} href={c.href} {...english(c.en)} className="rounded-full border bg-white px-4 py-2.5 text-sm font-semibold text-[#0E1B4D] transition hover:border-yellow-300">
                {c.label}{mark(c.en)}
              </Link>
            ))}
          </div>
          <h3 className="mb-6 text-center text-sm font-semibold text-gray-600">{home.clients.industriesTitle}</h3>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {home.clients.industries.map(([name, text]) => (
              <div key={name} className="rounded-xl border bg-white p-4">
                <p className="mb-1.5 text-sm font-semibold text-[#0E1B4D]">{name}</p>
                <p className="text-xs leading-relaxed text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-4 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-heading text-3xl font-bold text-[#0E1B4D]">{home.about.h}</h2>
            {home.about.paragraphs.map((p) => <p key={p} className="mb-4 leading-7 text-gray-600">{p}</p>)}
            <ul className="space-y-2 text-sm">
              {home.about.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} {...english(l.en)} className="font-semibold text-blue-800 hover:underline">{l.label}</Link>
                  {mark(l.en)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-blue p-8">
            <p className="mb-3 text-sm font-semibold text-yellow-400">{home.about.approachTitle}</p>
            <p className="font-heading text-lg leading-relaxed text-white/90">{home.about.approach}</p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={H2}>{home.why.h}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.why.items.map(([title, text]) => (
              <div key={title} className="rounded-xl border bg-white p-6">
                <h3 className="mb-2 font-heading font-semibold">{title}</h3>
                <p className="text-sm leading-6 text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={H2}>{home.guides.h}</h2>
          <p className="mb-10 mt-4 text-center text-gray-600">{home.guides.text}</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.guides.items.map((g) => (
              <Link key={g.href} href={g.href} className="rounded-xl border p-6 transition hover:shadow-lg">
                <h3 className="mb-2 font-heading font-semibold text-blue-800">{g.label}</h3>
                <p className="text-sm leading-6 text-gray-600">{g.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className={`${H2} mb-8`}>{home.faq.h}</h2>
          <FaqAccordion faqs={home.faq.items} />
        </div>
      </section>

      <GuideLeadForm title={home.lead.title} description={home.lead.text} eyebrow={ui.leadEyebrow} points={ui.leadPoints} />
    </div>
  )
}
