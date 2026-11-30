import NextLink from "next/link"
import type { ComponentProps } from "react"

/**
 * Drop-in replacement for next/link with prefetching OFF by default.
 *
 * Next.js prefetches every <Link> that scrolls into view, and on Vercel each
 * prefetch is a separate ISR read (billed per 8 KB). With 20-30 links on many
 * pages, background prefetches used far more of the monthly ISR-read quota
 * than real page views did. Pages now load only when a visitor clicks.
 *
 * Import this instead of next/link everywhere. To prefetch one specific
 * high-traffic link, pass prefetch={true} explicitly.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />
}
