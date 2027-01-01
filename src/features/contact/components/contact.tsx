import { useTranslation } from 'react-i18next'

import { PageTitle } from '@/components/page-title/page-title'
import { TranslationKeys } from '@/locales/translation-keys'

import { ContactProvider } from '../contexts/contact-provider'
import { ContactContent } from './contact-content'

export const Contact = () => {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 py-6 sm:py-10 md:py-16">
      <PageTitle>{t(TranslationKeys.ContactTitle)}</PageTitle>
      <ContactProvider>
        <ContactContent />
      </ContactProvider>
    </div>
  )
}
