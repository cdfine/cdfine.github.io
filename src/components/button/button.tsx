import { faCircleNotch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { ComponentProps } from 'react'

type ButtonProps = Omit<ComponentProps<'button'>, 'className' | 'type'> & {
  type?: 'button' | 'submit'
  isLoading?: boolean
}

export const Button = ({
  type = 'button',
  isLoading = false,
  disabled = false,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60"
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading && <FontAwesomeIcon icon={faCircleNotch} spin />}
      {children}
    </button>
  )
}
