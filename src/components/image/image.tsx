import type { ComponentProps } from 'react'

interface ImageProps extends Omit<ComponentProps<'img'>, 'src' | 'alt'> {
  src: string
  alt: string
}

export const Image = ({
  loading = 'lazy',
  decoding = 'async',
  ...props
}: ImageProps) => {
  return <img loading={loading} decoding={decoding} {...props} />
}
