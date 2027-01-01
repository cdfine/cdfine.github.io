import { useTranslation } from 'react-i18next'

import { PageTitle } from '@/components/page-title/page-title'
import { TranslationKeys } from '@/locales/translation-keys'

import { BlueskyFeed } from './bluesky-feed'

export const Blog = () => {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-10 py-6 sm:py-10 md:py-16">
      <PageTitle>{t(TranslationKeys.BlogTitle)}</PageTitle>
      <BlueskyFeed />
    </div>
  )
}
