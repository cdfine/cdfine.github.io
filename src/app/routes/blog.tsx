import { Blog } from '@/features/blog/components/blog'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { TranslationKeys } from '@/locales/translation-keys'

export const BlogRoute = () => {
  useDocumentTitle(TranslationKeys.BlogTitle)

  return <Blog />
}
