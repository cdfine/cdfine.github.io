import { use } from 'react'

import { ContactContext } from '../contexts/contact-context'

export const useContact = () => {
  const context = use(ContactContext)
  if (!context) {
    throw new Error('useContact must be used inside a ContactProvider')
  }
  return context
}
