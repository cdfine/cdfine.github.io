import type { ComponentProps } from 'react'

import { type FieldProps, FormField } from '@/components/form/form-field'

type DropdownProps = FieldProps &
  Pick<ComponentProps<'select'>, 'required'> & {
    placeholder: string
    options: { value: string; label: string }[]
  }

export const Dropdown = ({
  name,
  label,
  placeholder,
  options,
  ...props
}: DropdownProps) => {
  return (
    <FormField name={name} label={label}>
      {(controlProps) => (
        <select defaultValue="" {...props} {...controlProps}>
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </FormField>
  )
}
