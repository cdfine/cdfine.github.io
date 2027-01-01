import type { ParseKeys } from 'i18next'
import { type ReactNode, useId } from 'react'
import { type UseFormRegisterReturn, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

export interface FieldProps {
  name: string
  label: string
}

interface ControlProps extends UseFormRegisterReturn {
  id: string
  className: string
  'aria-invalid': boolean
  'aria-describedby': string | undefined
}

interface FormFieldProps extends FieldProps {
  children: (controlProps: ControlProps) => ReactNode
}

export const FormField = ({ name, label, children }: FormFieldProps) => {
  const id = useId()
  const errorId = `${id}-error`
  const { t } = useTranslation()
  const { register, getFieldState, formState } = useFormContext()
  const errorKey = getFieldState(name, formState).error?.message as
    ParseKeys | undefined

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children({
        ...register(name),
        id,
        className:
          'w-full rounded-md border border-input bg-card px-3 py-2 text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive aria-invalid:focus-visible:outline-destructive',
        'aria-invalid': errorKey !== undefined,
        'aria-describedby': errorKey && errorId,
      })}
      {errorKey && (
        <p id={errorId} className="text-sm text-destructive">
          {t(errorKey, { field: label })}
        </p>
      )}
    </div>
  )
}
