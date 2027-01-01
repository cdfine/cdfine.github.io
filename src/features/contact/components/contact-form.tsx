import { useTranslation } from 'react-i18next'

import { Dropdown } from '@/components/dropdown/dropdown'
import { Form } from '@/components/form/form'
import { SubmitButton } from '@/components/form/submit-button'
import { TextArea } from '@/components/text-area/text-area'
import { TextBox } from '@/components/text-box/text-box'
import { TranslationKeys } from '@/locales/translation-keys'

import { useContact } from '../hooks/use-contact'
import {
  contactSchema,
  contactSubjects,
  type ContactValues,
} from '../schemas/contact-schema'

const subjectLabels = {
  general: TranslationKeys.ContactSubjectGeneral,
  research: TranslationKeys.ContactSubjectResearch,
  teaching: TranslationKeys.ContactSubjectTeaching,
  dei: TranslationKeys.ContactSubjectDei,
  coaching: TranslationKeys.ContactSubjectCoaching,
} as const satisfies Record<ContactValues['subject'], string>

export const ContactForm = () => {
  const { t } = useTranslation()
  const { setIsSent } = useContact()

  const handleSubmit = (values: ContactValues) => {
    console.log(values)
    setIsSent(true)
  }

  return (
    <Form schema={contactSchema} onSubmit={handleSubmit}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-6 md:flex-row">
          <div className="md:flex-1">
            <TextBox
              name="name"
              label={t(TranslationKeys.ContactNameLabel)}
              autoComplete="name"
              required
            />
          </div>
          <div className="md:flex-1">
            <TextBox
              name="email"
              type="email"
              label={t(TranslationKeys.ContactEmailLabel)}
              autoComplete="email"
              required
            />
          </div>
        </div>
        <Dropdown
          name="subject"
          label={t(TranslationKeys.ContactSubjectLabel)}
          placeholder={t(TranslationKeys.ContactSubjectPlaceholder)}
          options={contactSubjects.map((subject) => ({
            value: subject,
            label: t(subjectLabels[subject]),
          }))}
          required
        />
        <TextArea
          name="message"
          label={t(TranslationKeys.ContactMessageLabel)}
          required
        />
        <div className="flex justify-end">
          <SubmitButton>{t(TranslationKeys.ContactSubmit)}</SubmitButton>
        </div>
      </div>
    </Form>
  )
}
