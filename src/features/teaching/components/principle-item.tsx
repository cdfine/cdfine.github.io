import type { ParseKeys } from 'i18next'
import { useTranslation } from 'react-i18next'

export interface PrincipleItemProps {
  title: ParseKeys
  description: ParseKeys
  practices: ParseKeys[]
}

export const PrincipleItem = ({
  title,
  description,
  practices,
}: PrincipleItemProps) => {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-4 border-t py-8 md:flex-row md:gap-14 lg:gap-20">
      <h3 className="text-xl font-semibold md:flex-1 md:text-2xl">
        {t(title)}
      </h3>
      <div className="flex flex-col gap-4 md:flex-2">
        <p className="text-base/relaxed sm:text-lg/relaxed">{t(description)}</p>
        <ul className="flex list-disc flex-col gap-1 pl-5 leading-relaxed text-foreground/85 marker:text-primary">
          {practices.map((practice) => (
            <li key={practice}>{t(practice)}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
