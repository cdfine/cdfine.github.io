import { useTranslation } from 'react-i18next'

import headshot from '@/assets/carli-headshot.webp'
import { Image } from '@/components/image/image'
import { TranslationKeys } from '@/locales/translation-keys'

export const Headshot = () => {
  const { t } = useTranslation()

  return (
    <div className="relative w-56 sm:w-64 md:sticky md:top-10 md:max-w-xs md:flex-1">
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-full bg-accent opacity-70 blur-2xl"
      />
      <Image
        src={headshot}
        alt={t(TranslationKeys.LandingPhotoAlt)}
        width={800}
        height={796}
        loading="eager"
        fetchPriority="high"
        className="relative aspect-square w-full rounded-full object-cover shadow-xl ring-4 ring-card"
      />
    </div>
  )
}
