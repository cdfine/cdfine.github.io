import { useTranslation } from 'react-i18next'

import { Button } from '@/components/button/button'
import { PageMessage } from '@/components/page-message/page-message'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { TranslationKeys } from '@/locales/translation-keys'

export const MainErrorFallback = () => {
  const { t } = useTranslation()
  useDocumentTitle(TranslationKeys.ErrorTitle)

  return (
    <div role="alert" className="flex min-h-dvh flex-col p-4 text-center">
      <PageMessage
        title={t(TranslationKeys.ErrorTitle)}
        description={t(TranslationKeys.ErrorDescription)}
      >
        <Button onClick={() => window.location.reload()}>
          {t(TranslationKeys.ErrorReload)}
        </Button>
      </PageMessage>
    </div>
  )
}
