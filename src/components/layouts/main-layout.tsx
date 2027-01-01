import type { PropsWithChildren, ReactNode } from 'react'

interface MainLayoutProps {
  header?: ReactNode
  footer?: ReactNode
}

export const MainLayout = ({
  header,
  footer,
  children,
}: PropsWithChildren<MainLayoutProps>) => {
  return (
    <div className="flex min-h-dvh flex-col">
      {header}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-5">
        {children}
      </main>
      {footer}
    </div>
  )
}
