import { Contact } from '@/features/contact/components/contact'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { TranslationKeys } from '@/locales/translation-keys'

export const ContactRoute = () => {
  useDocumentTitle(TranslationKeys.ContactTitle)

  return <Contact />
}
