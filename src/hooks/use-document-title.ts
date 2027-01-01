import type { ParseKeys } from 'i18next'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { TranslationKeys } from '@/locales/translation-keys'

// Sets the title to "<app name> | <page>", or just the app name without a key
export const useDocumentTitle = (titleKey?: ParseKeys) => {
  const { t } = useTranslation()

  const appName = t(TranslationKeys.AppName)
  const title = titleKey ? `${appName} | ${t(titleKey)}` : appName

  useEffect(() => {
    document.title = title
  }, [title])
}
