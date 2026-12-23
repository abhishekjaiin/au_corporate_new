import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { esHub } from "@/lib/i18n/pages/es"

export const metadata = localeMetadata(esHub, translatedAlternates("es", "hub"))

export default function Page() {
  return <LocalePage page={esHub} />
}
