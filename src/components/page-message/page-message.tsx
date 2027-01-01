import type { PropsWithChildren } from 'react'

interface PageMessageProps {
  title: string
  description: string
}

export const PageMessage = ({
  title,
  description,
  children,
}: PropsWithChildren<PageMessageProps>) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
      {children}
    </div>
  )
}
