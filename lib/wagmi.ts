import { createConfig, http } from 'wagmi'
import { baseSepolia, base } from 'wagmi/chains'
import { WALLETCONNECT_PROJECT_ID } from './constants'
import { injected, walletConnect, metaMask, coinbaseWallet } from 'wagmi/connectors'

export const config = createConfig({
  chains: [baseSepolia, base],
  connectors: [
    injected(),
    walletConnect({ projectId: WALLETCONNECT_PROJECT_ID }),
    metaMask(),
    coinbaseWallet({ appName: "My App" }),
  ],
  transports: {
    [baseSepolia.id]: http(),
    [base.id]: http(),
  },
})