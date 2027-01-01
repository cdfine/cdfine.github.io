import { useTranslation } from 'react-i18next'

import { TranslationKeys } from '@/locales/translation-keys'

import { PrincipleItem, type PrincipleItemProps } from './principle-item'
import { TeachingSection } from './teaching-section'

const principles: PrincipleItemProps[] = [
  {
    title: TranslationKeys.TeachingEnthusiasmTitle,
    description: TranslationKeys.TeachingEnthusiasmDescription,
    practices: [
      TranslationKeys.TeachingEnthusiasmAffirmations,
      TranslationKeys.TeachingEnthusiasmJoy,
      TranslationKeys.TeachingEnthusiasmGratitude,
    ],
  },
  {
    title: TranslationKeys.TeachingCompassionTitle,
    description: TranslationKeys.TeachingCompassionDescription,
    practices: [
      TranslationKeys.TeachingCompassionWelcoming,
      TranslationKeys.TeachingCompassionNonJudgmental,
      TranslationKeys.TeachingCompassionGrowthMindset,
    ],
  },
  {
    title: TranslationKeys.TeachingContentKnowledgeTitle,
    description: TranslationKeys.TeachingContentKnowledgeDescription,
    practices: [
      TranslationKeys.TeachingContentKnowledgeCritique,
      TranslationKeys.TeachingContentKnowledgeTransparency,
      TranslationKeys.TeachingContentKnowledgeNetwork,
    ],
  },
]

export const Philosophy = () => {
  const { t } = useTranslation()

  return (
    <TeachingSection
      title={t(TranslationKeys.TeachingPhilosophyTitle)}
      description={t(TranslationKeys.TeachingPhilosophyDescription)}
    >
      <ul className="flex flex-col">
        {principles.map((principle) => (
          <li key={principle.title}>
            <PrincipleItem {...principle} />
          </li>
        ))}
      </ul>
    </TeachingSection>
  )
}
