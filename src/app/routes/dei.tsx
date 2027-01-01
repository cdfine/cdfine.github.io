import { Dei } from '@/features/dei/components/dei'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { TranslationKeys } from '@/locales/translation-keys'

export const DeiRoute = () => {
  useDocumentTitle(TranslationKeys.DeiTitle)

  return <Dei />
}
