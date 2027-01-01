import { Trans } from 'react-i18next'

import { ExternalLink } from '@/components/external-link/external-link'
import { designer } from '@/config/designer'
import { TranslationKeys } from '@/locales/translation-keys'

export const Designer = () => {
  return (
    <p>
      <Trans
        i18nKey={TranslationKeys.FooterDesigner}
        values={{ name: designer.name }}
        components={{
          website: (
            <ExternalLink
              to={designer.url}
              className="underline hover:text-foreground"
            />
          ),
        }}
      />
    </p>
  )
}
