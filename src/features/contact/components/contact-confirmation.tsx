import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/button/button'
import { TranslationKeys } from '@/locales/translation-keys'

import { useContact } from '../hooks/use-contact'

export const ContactConfirmation = () => {
  const { t } = useTranslation()
  const { setIsSent } = useContact()
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-8 text-center text-card-foreground">
      <FontAwesomeIcon
        icon={faCircleCheck}
        size="3x"
        className="text-primary"
      />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-2xl font-bold tracking-tight outline-none"
      >
        {t(TranslationKeys.ContactConfirmationTitle)}
      </h2>
      <p>{t(TranslationKeys.ContactConfirmationDescription)}</p>
      <Button onClick={() => setIsSent(false)}>
        {t(TranslationKeys.ContactConfirmationReset)}
      </Button>
    </div>
  )
}
