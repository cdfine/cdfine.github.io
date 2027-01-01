import { useTranslation } from 'react-i18next'

import { PageTitle } from '@/components/page-title/page-title'
import { TranslationKeys } from '@/locales/translation-keys'

import { Bio } from './bio'
import { Headshot } from './headshot'

export const Landing = () => {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 py-6 sm:py-10 md:flex-row md:items-start md:gap-14 md:py-16 lg:gap-20">
      <div className="w-56 sm:w-64 md:sticky md:top-10 md:max-w-xs md:flex-1">
        <Headshot />
      </div>
      <div className="flex flex-col gap-6 md:flex-2">
        <PageTitle>{t(TranslationKeys.LandingTitle)}</PageTitle>
        <Bio />
      </div>
    </div>
  )
}
