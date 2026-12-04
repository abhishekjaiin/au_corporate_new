"use client"

import { useEffect } from "react"

/**
 * FAQ answers are collapsed <details> elements. When a visitor arrives on a
 * link to one question (e.g. /usa-to-india/faq#some-question), open that
 * question so the answer is visible straight away.
 */
export function FaqHashOpener() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (!id) return
      const el = document.getElementById(id)
      if (el instanceof HTMLDetailsElement) {
        el.open = true
        el.scrollIntoView({ block: "start" })
      }
    }
    open()
    window.addEventListener("hashchange", open)
    return () => window.removeEventListener("hashchange", open)
  }, [])
  return null
}
