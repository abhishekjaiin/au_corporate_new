import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { esSetup } from "@/lib/i18n/pages/es"

export const metadata = localeMetadata(esSetup, translatedAlternates("es", "incorporation-process"))

export default function Page() {
  return <LocalePage page={esSetup} />
}
