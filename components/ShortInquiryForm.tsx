"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import {
  LeadSuccess,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
  inputClass,
  leadSubject,
  type Submitted,
} from "@/components/Web3Form"
import { getStoredAttribution } from "@/lib/attribution"
import { DIAL_CODES, guessDialIso, locateDialIso } from "@/lib/dial-codes"
import { countryFromPath, needFromPath, trackEvent } from "@/lib/lead-context"
import { markLeadSubmitted } from "@/lib/lead-popup"

/** Five-field enquiry form for the automatic popup (FloatingInquiryCTA). */
export function ShortInquiryForm() {
  const uid = useId()
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle")
  const [submitted, setSubmitted] = useState<Submitted | null>(null)
  const [iso, setIso] = useState("US")
  const dial = DIAL_CODES.find((c) => c.iso === iso) ?? DIAL_CODES[0]

  // Preselect the visitor's own country, unless they have already picked one.
  const picked = useRef(false)
  useEffect(() => {
    let active = true
    setIso(guessDialIso(countryFromPath(window.location.pathname)))
    locateDialIso().then((found) => {
      if (active && found && !picked.current) setIso(found)
    })
    return () => {
      active = false
    }
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("submitting")
    const path = window.location.pathname
    const need = needFromPath(path)
    const formData = new FormData(event.currentTarget)
    for (const [key, value] of Object.entries(getStoredAttribution())) {
      if (value) formData.set(key, value)
    }
    const phone = String(formData.get("phone") || "").trim()
    if (phone) formData.set("phone", phone.startsWith("+") ? phone : `${dial.dial} ${phone}`)
    else formData.delete("phone")
    // The page topic is a hint for the inbox; the visitor did not choose it.
    if (need) formData.set("page_topic", need)
    formData.set("subject", leadSubject("quick enquiry", need))
    formData.set("page", window.location.href)
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: formData })
      const result = await res.json()
      if (!result.success) {
        setStatus("error")
        return
      }
      trackEvent("generate_lead", { lead_need: need, form_location: "auto_popup", page_path: path })
      markLeadSubmitted()
      setSubmitted({ name: String(formData.get("name") || ""), email: String(formData.get("email") || ""), need: "" })
    } catch {
      setStatus("error")
    }
  }

  if (submitted) return <LeadSuccess submitted={submitted} compact />

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="from_name" value="AU Corporate Website" />
      {/* Spam trap: hidden from people, filled in by bots, rejected by Web3Forms. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <input type="text" name="name" required autoComplete="name" aria-label="Full name" placeholder="Full Name *" className={inputClass} />
      <input type="text" name="company" autoComplete="organization" aria-label="Company name" placeholder="Company Name" className={inputClass} />
      <input type="email" name="email" required autoComplete="email" aria-label="Email address" placeholder="Email Address *" className={inputClass} />

      <div className="flex rounded-lg border border-[#d6dce6] bg-white shadow-sm focus-within:border-[#0E1B4D] focus-within:ring-2 focus-within:ring-[#FFD21F]/40">
        {/* The list shows country names; the closed box shows only the code. */}
        <div className="relative flex w-24 shrink-0 items-center justify-between border-r border-[#d6dce6] px-4 text-sm text-gray-900">
          <span aria-hidden="true">{dial.dial}</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
          <select
            value={iso}
            onChange={(e) => {
              picked.current = true
              setIso(e.target.value)
            }}
            aria-label="Country code"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          >
            {DIAL_CODES.map((c) => (
              <option key={c.iso} value={c.iso}>
                {c.name} ({c.dial})
              </option>
            ))}
          </select>
        </div>
        <input
          type="tel"
          name="phone"
          autoComplete="tel-national"
          aria-label="Phone number"
          placeholder="Phone Number"
          className="w-full min-w-0 rounded-r-lg bg-transparent px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className="mb-1.5 block text-sm text-[#243047]">
          Message <span className="text-blue-800">*</span>
        </label>
        <textarea id={`${uid}-message`} name="message" required rows={3} placeholder="Your message" className={inputClass} />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600" role="alert">
          Something went wrong. Please try again, or email{" "}
          <a href="mailto:partner@theaucorp.com" className="font-semibold underline">
            partner@theaucorp.com
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-[#FFD21F] px-6 py-3 text-sm font-bold text-[#0E1B4D] shadow-sm transition hover:bg-[#F2B705] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send Enquiry"}
      </button>
      <p className="text-center text-xs text-gray-500">
        We reply within 24 hours. See our{" "}
        <a href="/privacy" target="_blank" className="underline hover:text-gray-700">
          privacy policy
        </a>
        .
      </p>
    </form>
  )
}
