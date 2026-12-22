/**
 * Short enquiry popup: opens by itself once on each page during a visit.
 * On desktop it opens after POPUP_DELAY_SECONDS. On phones it waits until the
 * visitor has also scrolled halfway, because Google can rank a page lower when
 * a popup covers the content as soon as someone arrives from search. It never
 * opens again in a browser that has already sent an enquiry.
 */
export const POPUP_DELAY_SECONDS = 8

/** Most popups one visitor sees per visit. Set to 1 to show it on the first page only. */
export const POPUP_MAX_PER_VISIT = Infinity

const SEEN_KEY = "au_lead_popup_pages"
const SUBMITTED_KEY = "au_lead_submitted"

/** Pages that are already a form, plus legal and staff pages. */
const NO_POPUP = ["/contact", "/free-consultation", "/career", "/privacy", "/terms", "/admin", "/login"]

function clean(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/"
}

/** True on the pages where the popup should run. */
export function isPopupPage(pathname: string): boolean {
  const path = clean(pathname)
  return !NO_POPUP.some((p) => path === p || path.startsWith(`${p}/`) || path.startsWith(`${p}-`))
}

function seenPages(): string[] {
  try {
    return JSON.parse(window.sessionStorage.getItem(SEEN_KEY) || "[]")
  } catch {
    return []
  }
}

/** Whether the popup should still open on this page in this visit. */
export function shouldAutoPopup(pathname: string): boolean {
  try {
    if (window.localStorage.getItem(SUBMITTED_KEY)) return false
  } catch {
    /* storage blocked: carry on */
  }
  const seen = seenPages()
  return seen.length < POPUP_MAX_PER_VISIT && !seen.includes(clean(pathname))
}

export function markPopupSeen(pathname: string) {
  try {
    window.sessionStorage.setItem(SEEN_KEY, JSON.stringify([...seenPages(), clean(pathname)]))
  } catch {
    /* storage blocked: the popup may show again, which is acceptable */
  }
}

export function markLeadSubmitted() {
  try {
    window.localStorage.setItem(SUBMITTED_KEY, String(Date.now()))
  } catch {
    /* storage blocked */
  }
}
