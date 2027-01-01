import { Research } from '@/features/research/components/research'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { TranslationKeys } from '@/locales/translation-keys'

export const ResearchRoute = () => {
  useDocumentTitle(TranslationKeys.ResearchTitle)

  return <Research />
}
