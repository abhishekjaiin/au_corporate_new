import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { esDocs } from "@/lib/i18n/pages/es"

export const metadata = localeMetadata(esDocs, translatedAlternates("es", "documents-and-apostille"))

export default function Page() {
  return <LocalePage page={esDocs} />
}
