import { useTranslation } from 'react-i18next'

import { ExternalLink } from '@/components/external-link/external-link'
import { TranslationKeys } from '@/locales/translation-keys'

import { MaterialContent } from './material-content'
import { TeachingSection } from './teaching-section'

const links = {
  everydayResearchMethods:
    'https://everydayresearchmethods.com/2024/03/really-cutting-out-meat-might-help-prevent-snoring/',
} as const

export const Materials = () => {
  const { t } = useTranslation()

  return (
    <TeachingSection title={t(TranslationKeys.TeachingMaterialsTitle)}>
      <ExternalLink
        to={links.everydayResearchMethods}
        className="group rounded-2xl border bg-card p-6 text-card-foreground transition-colors hover:border-primary"
      >
        <MaterialContent
          title={t(TranslationKeys.TeachingEverydayResearchMethodsTitle)}
          description={t(
            TranslationKeys.TeachingEverydayResearchMethodsDescription,
          )}
        />
      </ExternalLink>
    </TeachingSection>
  )
}
