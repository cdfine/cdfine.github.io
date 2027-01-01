import type { PropsWithChildren } from 'react'

export const PageTitle = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col items-center gap-4 md:items-start">
      <h1 className="text-center text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-left lg:text-6xl">
        {children}
      </h1>
      <span aria-hidden="true" className="h-1 w-16 rounded-full bg-primary" />
    </div>
  )
}
