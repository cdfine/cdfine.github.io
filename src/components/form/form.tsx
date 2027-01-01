import { zodResolver } from '@hookform/resolvers/zod'
import { type PropsWithChildren, useState } from 'react'
import { FormProvider, type SubmitHandler, useForm } from 'react-hook-form'
import type { z } from 'zod'

import { TranslationKeys } from '@/locales/translation-keys'

interface FormProps<Schema extends z.ZodObject> {
  schema: Schema
  onSubmit: SubmitHandler<z.output<Schema>>
}

export const Form = <Schema extends z.ZodObject>({
  schema,
  onSubmit,
  children,
}: PropsWithChildren<FormProps<Schema>>) => {
  const form = useForm<z.input<Schema>, unknown, z.output<Schema>>({
    resolver: zodResolver(schema, {
      error: () => TranslationKeys.FormGenericError,
    }),
  })
  const [isSending, setIsSending] = useState(false)

  const handleValid: typeof onSubmit = async (values, e) => {
    setIsSending(true)
    try {
      await onSubmit(values, e)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <FormProvider {...form}>
      <form noValidate onSubmit={(e) => void form.handleSubmit(handleValid)(e)}>
        <fieldset disabled={isSending} className="min-w-0">
          {children}
        </fieldset>
      </form>
    </FormProvider>
  )
}
