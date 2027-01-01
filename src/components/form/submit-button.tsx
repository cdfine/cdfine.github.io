import type { PropsWithChildren } from 'react'
import { useFormContext } from 'react-hook-form'

import { Button } from '@/components/button/button'

export const SubmitButton = ({ children }: PropsWithChildren) => {
  const { formState } = useFormContext()

  return (
    <Button type="submit" isLoading={formState.isSubmitting}>
      {children}
    </Button>
  )
}
