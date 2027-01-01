import { useTranslation } from 'react-i18next'

import { TranslationKeys } from '@/locales/translation-keys'

import { CourseItem, type CourseItemProps } from './course-item'
import { TeachingSection } from './teaching-section'

const courses: CourseItemProps[] = [
  {
    title: 'Biological Basis of Behavior',
    code: 'PSYC301',
    instructor: 'Anna Li',
  },
  { title: 'Brain & Behavior', code: 'PSYC314', instructor: 'Philip Gable' },
  { title: 'Cognition', code: 'PSYC340', instructor: 'Kristen Begosh' },
  {
    title: 'Measurement & Statistics',
    code: 'PSYC209',
    instructor: 'Stacia Bourne',
  },
  { title: 'Research Methods', code: 'PSYC207', instructor: 'Beth Morling' },
  { title: 'Analysing Data', instructor: 'Jennifer Mankin' },
  { title: 'Cognition in Clinical Contexts', instructor: 'Sophie Anns' },
  { title: 'Brain & Behaviour', instructor: 'Maria Hadjimarkou' },
]

export const Experience = () => {
  const { t } = useTranslation()

  return (
    <TeachingSection
      title={t(TranslationKeys.TeachingExperienceTitle)}
      description={t(TranslationKeys.TeachingExperienceDescription)}
    >
      <ul className="flex flex-wrap gap-x-10">
        {courses.map((course) => (
          <li key={course.title} className="w-full md:w-[calc(50%-1.25rem)]">
            <CourseItem {...course} />
          </li>
        ))}
      </ul>
    </TeachingSection>
  )
}
