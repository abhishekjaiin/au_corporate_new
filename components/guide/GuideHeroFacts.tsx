"use client"

import { usePathname } from "next/navigation"
import { Check } from "lucide-react"
import Link from "@/components/SiteLink"
import { guideServiceFor } from "@/lib/guides/guide-services"
import { countryFromPath } from "@/lib/lead-context"

/**
 * Service summary card on the right of GuideHero, matching the card on the
 * service pages. Client component only to read the pathname; it still
 * renders on the server, so the card is in the page's HTML.
 */
export function GuideHeroFacts() {
  const path = usePathname() || "/"
  const service = guideServiceFor(path)
  const country = countryFromPath(path)
  const named = country && /^(USA|United Kingdom|United Arab Emirates)$/.test(country) ? `the ${country === "United Arab Emirates" ? "UAE" : country}` : country

  const facts = [
    service.key === "subsidiary"
      ? { title: "Fixed Fee", body: "USD 750–1,000 all-inclusive (share capital up to ₹10 lakh)" }
      : { title: service.name, body: "Handled end to end by our Chartered Accountants" },
    { title: "Free First Consultation", body: "A Chartered Accountant reviews your plan" },
    { title: "Fixed Written Quote", body: "Agreed before any work starts" },
    service.key === "digitaltax"
      ? { title: "Current Client: Meshy AI", body: "An AI 3D model generator" }
      : named
      ? { title: `For Companies from ${named}`, body: "Parent documents, treaty position and head-office reporting covered" }
      : { title: "Clients from 10+ Countries", body: "Parent companies across the Americas, Europe, the Middle East and Asia" },
  ]

  return (
    <aside className="flex-1 min-w-[280px] rounded-2xl border border-white/20 bg-white/5 p-6 md:p-7" aria-label="Service summary">
      <ul className="space-y-5">
        {facts.map((f) => (
          <li key={f.title} className="flex gap-3">
            <span className="mt-0.5 flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-full bg-gold">
              <Check size={13} strokeWidth={3} className="text-[#081a42]" />
            </span>
            <div>
              <strong className="block text-white font-bold">{f.title}</strong>
              <span className="block text-sm text-white/70">{f.body}</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 border-t border-white/15 pt-4 text-sm text-white/80">
        Service:{" "}
        <Link href={service.path} className="font-semibold text-gold hover:underline">
          {service.name}
        </Link>
      </p>
    </aside>
  )
}
