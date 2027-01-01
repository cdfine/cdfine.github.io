import { useContact } from '../hooks/use-contact'
import { ContactConfirmation } from './contact-confirmation'
import { ContactForm } from './contact-form'

export const ContactContent = () => {
  const { isSent } = useContact()

  return isSent ? <ContactConfirmation /> : <ContactForm />
}
