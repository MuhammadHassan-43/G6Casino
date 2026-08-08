'use client'

import { wagmiAdapter } from '@/config'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createAppKit } from '@reown/appkit/react'
import { mainnet } from '@reown/appkit/networks'
import React, { ReactNode } from 'react'
import { cookieToInitialState, WagmiProvider, type Config } from 'wagmi'

// Query Client for React Query
const queryClient = new QueryClient()


const metadata = {
  name: 'G6Casino',
  description: 'The official coin of the underground gaming world — a blockchain-powered, GTA-inspired casino metaverse fueled by $G6C.',
  url: 'https://g6crypto.com',
  icons: ['https://g6crypto.com/images/favicon.png']
}

// Create AppKit Modal
createAppKit({
  adapters: [wagmiAdapter],
  projectId: '607b859762f15c79f156a6929fa56739',
  networks: [mainnet],
  defaultNetwork: mainnet,
  metadata,
  features: {
    analytics: true
  }
})

export default function ContextProvider({
  children,
  cookies
}: {
  children: ReactNode
  cookies: string | null
}) {
  const initialState = cookieToInitialState(
    wagmiAdapter.wagmiConfig as Config,
    cookies
  )

  return (
    <WagmiProvider
      config={wagmiAdapter.wagmiConfig as Config}
      initialState={initialState}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  )
}
