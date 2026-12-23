import { LocaleHome, localeHomeMetadata } from "@/components/i18n/LocaleHome"
import { jaHome } from "@/lib/i18n/pages/home"

export const metadata = localeHomeMetadata(jaHome)

export default function Page() {
  return <LocaleHome home={jaHome} />
}
