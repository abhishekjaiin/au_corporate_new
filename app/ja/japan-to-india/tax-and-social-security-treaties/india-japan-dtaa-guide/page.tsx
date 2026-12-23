import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { jaTreaty } from "@/lib/i18n/pages/ja"

export const metadata = localeMetadata(jaTreaty, translatedAlternates("ja", "india-dtaa"))

export default function Page() {
  return <LocalePage page={jaTreaty} />
}
