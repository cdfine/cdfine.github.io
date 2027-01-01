import { Coaching } from '@/features/coaching/components/coaching'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { TranslationKeys } from '@/locales/translation-keys'

export const CoachingRoute = () => {
  useDocumentTitle(TranslationKeys.CoachingTitle)

  return <Coaching />
}
