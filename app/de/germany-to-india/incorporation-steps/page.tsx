import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { deSetup } from "@/lib/i18n/pages/de"

export const metadata = localeMetadata(deSetup, translatedAlternates("de", "incorporation-process"))

export default function Page() {
  return <LocalePage page={deSetup} />
}
