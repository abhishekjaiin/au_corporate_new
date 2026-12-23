import { LocaleHome, localeHomeMetadata } from "@/components/i18n/LocaleHome"
import { deHome } from "@/lib/i18n/pages/home"

export const metadata = localeHomeMetadata(deHome)

export default function Page() {
  return <LocaleHome home={deHome} />
}
