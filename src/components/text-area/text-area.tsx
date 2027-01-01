import type { ComponentProps } from 'react'

import { type FieldProps, FormField } from '@/components/form/form-field'

type TextAreaProps = FieldProps &
  Pick<ComponentProps<'textarea'>, 'required' | 'rows'>

export const TextArea = ({
  name,
  label,
  rows = 6,
  ...props
}: TextAreaProps) => {
  return (
    <FormField name={name} label={label}>
      {(controlProps) => <textarea rows={rows} {...props} {...controlProps} />}
    </FormField>
  )
}
