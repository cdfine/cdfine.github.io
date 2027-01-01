import { useTranslation } from 'react-i18next'

import { TranslationKeys } from '@/locales/translation-keys'

export interface CourseItemProps {
  title: string
  instructor: string
  code?: string
}

export const CourseItem = ({ title, instructor, code }: CourseItemProps) => {
  const { t } = useTranslation()

  return (
    <li className="flex w-full items-center justify-between gap-4 border-t py-4 md:w-[calc(50%-1.25rem)]">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">
          {t(TranslationKeys.TeachingExperienceInstructor, {
            name: instructor,
          })}
        </p>
      </div>
      {code && (
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium tracking-wide">
          {code}
        </span>
      )}
    </li>
  )
}
