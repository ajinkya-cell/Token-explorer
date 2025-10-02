"use client"

import { WagmiProvider } from "wagmi"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { config } from "@/utils/wagmi"
import { ReactNode, useState } from "react"

export function Providers({ children }: { children: ReactNode }) {
  // ⚠️ Important: Create QueryClient inside useState, so it’s stable across renders
  const [queryClient] = useState(() => new QueryClient())

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
