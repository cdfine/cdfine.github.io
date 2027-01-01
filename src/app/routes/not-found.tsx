import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { PageMessage } from '@/components/page-message/page-message'
import { paths } from '@/config/paths'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { TranslationKeys } from '@/locales/translation-keys'

export const NotFoundRoute = () => {
  const { t } = useTranslation()
  useDocumentTitle(TranslationKeys.NotFoundTitle)

  return (
    <PageMessage
      title={t(TranslationKeys.NotFoundTitle)}
      description={t(TranslationKeys.NotFoundDescription)}
    >
      <Link
        to={paths.landing.getHref()}
        className="text-primary hover:text-primary/80"
      >
        {t(TranslationKeys.NotFoundHomeLink)}
      </Link>
    </PageMessage>
  )
}
