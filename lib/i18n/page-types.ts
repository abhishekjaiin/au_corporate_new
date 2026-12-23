import type { Locale } from "@/lib/i18n/locale"

/** Text may contain **bold** and [links](/path). */
export type Block =
  | string
  | { ul: string[] }
  | { ol: string[] }
  | { note: string }
  | { table: { head: string[]; rows: string[][] } }

export type LocalePageData = {
  locale: Locale
  path: string
  /** Title for the browser tab and Google. */
  title: string
  description: string
  eyebrow: string
  h1: string
  answer: string
  facts: { title: string; rows: [string, string][] }
  sections: { id: string; h: string; blocks: Block[] }[]
  faqs: { q: string; a: string }[]
  sources: { label: string; href: string }[]
  published: string
  leadTitle: string
  leadText: string
}
