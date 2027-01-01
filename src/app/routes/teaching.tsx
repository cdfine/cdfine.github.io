import { Teaching } from '@/features/teaching/components/teaching'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { TranslationKeys } from '@/locales/translation-keys'

export const TeachingRoute = () => {
  useDocumentTitle(TranslationKeys.TeachingTitle)

  return <Teaching />
}
