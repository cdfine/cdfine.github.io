import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type PropsWithChildren, useState } from 'react'

import { queryConfig } from '@/lib/react-query'

export const AppProvider = ({ children }: PropsWithChildren) => {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: queryConfig }),
  )

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
