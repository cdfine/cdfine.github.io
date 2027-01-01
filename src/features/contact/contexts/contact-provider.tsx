import { type PropsWithChildren, useMemo, useState } from 'react'

import { ContactContext } from './contact-context'

export const ContactProvider = ({ children }: PropsWithChildren) => {
  const [isSent, setIsSent] = useState(false)
  const value = useMemo(() => ({ isSent, setIsSent }), [isSent])

  return <ContactContext value={value}>{children}</ContactContext>
}
