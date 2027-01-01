import { z } from 'zod'

import { TranslationKeys } from '@/locales/translation-keys'

export const contactSubjects = [
  'general',
  'research',
  'teaching',
  'dei',
  'coaching',
] as const

export const contactSchema = z.object({
  name: z.string().trim().min(1, { error: TranslationKeys.ContactNameError }),
  email: z.email({ error: TranslationKeys.ContactEmailError }),
  subject: z.enum(contactSubjects, {
    error: TranslationKeys.ContactSubjectError,
  }),
  message: z
    .string()
    .trim()
    .min(1, { error: TranslationKeys.ContactMessageError }),
})

export type ContactValues = z.infer<typeof contactSchema>
