import type { PropsWithChildren } from 'react'

interface TeachingSectionProps {
  title: string
  description?: string
}

export const TeachingSection = ({
  title,
  description,
  children,
}: PropsWithChildren<TeachingSectionProps>) => {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-3xl text-base/relaxed text-foreground/85 sm:text-lg/relaxed">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  )
}
