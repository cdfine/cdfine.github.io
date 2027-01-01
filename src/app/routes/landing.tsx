import { Landing } from '@/features/landing/components/landing'
import { useDocumentTitle } from '@/hooks/use-document-title'

export const LandingRoute = () => {
  useDocumentTitle()

  return <Landing />
}
