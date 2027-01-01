import { createContext } from 'react'

interface ContactContextValue {
  isSent: boolean
  setIsSent: (isSent: boolean) => void
}

export const ContactContext = createContext<ContactContextValue | null>(null)
