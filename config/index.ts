// src/config/index.ts
import { cookieStorage, createStorage } from '@wagmi/core'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, arbitrum, polygon } from '@reown/appkit/networks'

// export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID

// if (!projectId) {
//   throw new Error('NEXT_PUBLIC_PROJECT_ID is not defined')
// }

export const networks = [mainnet, arbitrum, polygon]

export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage
  }),
  ssr: true,
  projectId: '607b859762f15c79f156a6929fa56739',
  networks
})

export const config = wagmiAdapter.wagmiConfig
