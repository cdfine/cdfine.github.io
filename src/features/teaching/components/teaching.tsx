import { useTranslation } from 'react-i18next'

import { PageTitle } from '@/components/page-title/page-title'
import { TranslationKeys } from '@/locales/translation-keys'

import { Experience } from './experience'
import { Materials } from './materials'
import { Philosophy } from './philosophy'

export const Teaching = () => {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-14 py-6 sm:py-10 md:gap-20 md:py-16">
      <PageTitle>{t(TranslationKeys.TeachingTitle)}</PageTitle>
      <Philosophy />
      <Experience />
      <Materials />
    </div>
  )
}
