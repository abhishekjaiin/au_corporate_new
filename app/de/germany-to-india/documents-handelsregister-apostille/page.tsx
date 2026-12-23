import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { deDocs } from "@/lib/i18n/pages/de"

export const metadata = localeMetadata(deDocs, translatedAlternates("de", "documents-and-apostille"))

export default function Page() {
  return <LocalePage page={deDocs} />
}
