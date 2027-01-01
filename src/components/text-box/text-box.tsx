import type { ComponentProps } from 'react'

import { type FieldProps, FormField } from '@/components/form/form-field'

type TextBoxProps = FieldProps &
  Pick<ComponentProps<'input'>, 'autoComplete' | 'required'> & {
    type?: 'text' | 'email'
  }

export const TextBox = ({
  name,
  label,
  type = 'text',
  ...props
}: TextBoxProps) => {
  return (
    <FormField name={name} label={label}>
      {(controlProps) => <input type={type} {...props} {...controlProps} />}
    </FormField>
  )
}
