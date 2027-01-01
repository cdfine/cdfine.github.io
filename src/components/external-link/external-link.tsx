import type { ComponentProps } from 'react'
import { Link } from 'react-router'

type ExternalLinkProps = Omit<ComponentProps<typeof Link>, 'target' | 'rel'>

export const ExternalLink = (props: ExternalLinkProps) => {
  return <Link {...props} target="_blank" rel="noopener noreferrer" />
}
