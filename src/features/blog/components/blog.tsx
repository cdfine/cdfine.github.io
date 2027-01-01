import { useTranslation } from 'react-i18next'

import { PageMessage } from '@/components/page-message/page-message'
import { TranslationKeys } from '@/locales/translation-keys'

export const Blog = () => {
  const { t } = useTranslation()

  return (
    <PageMessage
      title={t(TranslationKeys.BlogTitle)}
      description={t(TranslationKeys.BlogDescription)}
    />
  )
}
