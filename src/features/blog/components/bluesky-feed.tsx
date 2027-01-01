import 'bluesky-profile-feed-embed/style.css'
import './bluesky-feed.css'

import { useTranslation } from 'react-i18next'

import { Spinner } from '@/components/spinner/spinner'
import { TranslationKeys } from '@/locales/translation-keys'

import { useBlueskyFeed } from '../api/get-bluesky-feed'

export const BlueskyFeed = () => {
  const { t } = useTranslation()
  const { data: html, isPending } = useBlueskyFeed()

  if (isPending) {
    return <Spinner />
  }

  if (!html) {
    return (
      <p role="alert" className="text-center text-muted-foreground">
        {t(TranslationKeys.BlueskyError)}
      </p>
    )
  }

  // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml -- made safe by renderFeedHtml
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
