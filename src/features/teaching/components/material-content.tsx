import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { ParseKeys } from 'i18next'
import { useTranslation } from 'react-i18next'

interface MaterialContentProps {
  title: ParseKeys
  description: ParseKeys
}

export const MaterialContent = ({
  title,
  description,
}: MaterialContentProps) => {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-6">
        <h3 className="text-xl font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors group-hover:decoration-primary">
          {t(title)}
        </h3>
        <FontAwesomeIcon
          icon={faArrowUpRightFromSquare}
          className="text-primary"
        />
      </div>
      <p className="max-w-3xl leading-relaxed text-card-foreground/85">
        {t(description)}
      </p>
    </div>
  )
}
