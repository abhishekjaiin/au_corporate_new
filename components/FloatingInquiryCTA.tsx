"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { X } from "lucide-react"
import { WhatsAppIcon } from "@/components/WhatsAppIcon"
import { ShortInquiryForm } from "@/components/ShortInquiryForm"
import { Web3Form } from "@/components/Web3Form"
import { captureAttribution } from "@/lib/attribution"
import { OPEN_INQUIRY_MODAL_EVENT } from "@/lib/inquiry-modal"
import { trackEvent } from "@/lib/lead-context"
import { localeFromPath } from "@/lib/i18n/locale"
import { UI } from "@/lib/i18n/ui"
import { POPUP_DELAY_SECONDS, isPopupPage, markPopupSeen, shouldAutoPopup } from "@/lib/lead-popup"

export function FloatingInquiryCTA() {
  const [open, setOpen] = useState(false)
  const [auto, setAuto] = useState(false)
  const [barDismissed, setBarDismissed] = useState(false)
  const pathname = usePathname()
  const locale = localeFromPath(pathname)
  const t = locale ? UI[locale] : null

  // The short form opens by itself once per page in a visit: after a delay on
  // desktop, and on phones only once the visitor has also scrolled halfway.
  useEffect(() => {
    if (!pathname || !isPopupPage(pathname) || !shouldAutoPopup(pathname)) return
    const isPhone = !window.matchMedia("(min-width: 1024px)").matches
    const start = Date.now()
    let halfway = false
    const timer = window.setInterval(() => {
      const page = document.documentElement
      if (window.scrollY + window.innerHeight / 2 >= page.scrollHeight / 2) halfway = true
      if (Date.now() - start < POPUP_DELAY_SECONDS * 1000 || (isPhone && !halfway)) return
      if (!shouldAutoPopup(pathname)) {
        window.clearInterval(timer)
        return
      }
      // Wait while the tab is hidden, or the visitor is typing in a form, has
      // another panel open, or is using a menu. The next tick tries again.
      if (document.hidden) return
      if (document.activeElement?.closest("form")) return
      if (document.querySelector('[role="dialog"], aside[aria-label="Quick enquiry"][aria-hidden="false"], header [aria-expanded="true"]')) return
      window.clearInterval(timer)
      markPopupSeen(pathname)
      trackEvent("lead_popup_shown", { popup_mode: "auto", page_path: pathname })
      setAuto(true)
      setOpen(true)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [pathname])

  useEffect(() => {
    captureAttribution()
  }, [])

  // Count contact clicks sitewide (WhatsApp, call booking, phone, email) as
  // GA4 events, so every route to a lead is measured, not just the form.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!link) return
      const href = link.getAttribute("href") || ""
      const name = href.startsWith("https://wa.me")
        ? "whatsapp_click"
        : href.includes("cal.com/")
          ? "book_call_click"
          : href.startsWith("tel:")
            ? "phone_click"
            : href.startsWith("mailto:")
              ? "email_click"
              : ""
      if (name) trackEvent(name, { link_url: href.split("?")[0], page_path: window.location.pathname })
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  useEffect(() => {
    const onOpen = () => {
      setAuto(false)
      setOpen(true)
    }
    window.addEventListener(OPEN_INQUIRY_MODAL_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_INQUIRY_MODAL_EVENT, onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <>
      {/* Phone bar: the two ways to reach us, always in the same place. */}
      {!barDismissed && (
        <div className="fixed inset-x-0 bottom-0 z-[55] flex items-center gap-2 border-t border-gray-200 bg-white px-3 py-2 shadow-[0_-2px_10px_rgba(8,26,66,0.12)] lg:hidden">
          <a
            href="https://cal.com/abhishek-jaiin-ybbklq/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 flex-1 items-center justify-center rounded-lg bg-gold text-sm font-bold text-[#081a42]"
          >
            {t ? t.callBar : "Book a free call"}
          </a>
          <a
            href="https://wa.me/919999010513"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border-2 border-[#081a42] text-sm font-bold text-[#081a42]"
          >
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setBarDismissed(true)}
            aria-label={t ? t.dismiss : "Dismiss"}
            className="flex h-11 w-9 shrink-0 items-center justify-center text-[#081a42]/70 hover:text-[#081a42]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Modal */}
      {open && (
        <div
          role="presentation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#081a42]/55 p-4 backdrop-blur-sm"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t ? t.contact : "Enquiry form"}
            lang={locale ?? undefined}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t ? t.close : "Close"}
              className="absolute right-3 top-3 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#081a42]/5 text-[#081a42] hover:bg-[#081a42]/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {auto ? (
              <>
                <h3 className="mb-4 pr-8 text-xl font-bold text-[#081a42]">{t ? t.popupTitle : "Contact Us Today"}</h3>
                <ShortInquiryForm />
              </>
            ) : (
              <>
                <h3 className="mb-1 text-xl font-bold text-[#081a42]">
                  {t ? t.expertTitle : "Talk to an Expert"}
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  {t ? t.expertText : "Tell us what you're planning. A Chartered Accountant replies within 24 hours."}
                </p>
                <Web3Form compact />
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
