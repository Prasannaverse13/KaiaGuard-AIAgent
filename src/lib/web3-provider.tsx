"use client";

import * as React from "react";
import {
  RainbowKitProvider,
  getDefaultWallets,
  connectorsForWallets,
} from '@rainbow-me/rainbowkit';
import {
  bitgetWallet,
} from '@rainbow-me/rainbowkit/wallets';
import { createConfig, WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Chain } from "viem";
import { mainnet } from "viem/chains";


export const kaia = {
  id: 8217,
  name: 'Kaia Mainnet',
  nativeCurrency: { name: 'Kaia', symbol: 'KAIA', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://public-en-kairos.node.kaia.io'] },
  },
  blockExplorers: {
    default: { name: 'KaiaScope', url: 'https://scope.kaia.io' },
  },
} as const satisfies Chain;

export const baobab = {
  id: 1001,
  name: 'Kaia Testnet (Baobab)',
  nativeCurrency: { name: 'Kaia', symbol: 'KAIA', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://public-en-baobab.node.kaia.io'] },
  },
  blockExplorers: {
    default: { name: 'KaiaScope', url: 'https://baobab.scope.kaia.io' },
  },
  testnet: true,
} as const satisfies Chain;

const projectId = 'YOUR_PROJECT_ID'; // Replace with your WalletConnect Project ID
const chains = [kaia, baobab, mainnet] as const;

const { wallets } = getDefaultWallets();

const connectors = connectorsForWallets(
  [
    ...wallets,
    {
      groupName: 'Other',
      wallets: [bitgetWallet],
    },
  ],
  {
    appName: 'KaiaGuard',
    projectId,
  }
);


const config = createConfig({
  connectors,
  chains,
  ssr: true, 
});

const queryClient = new QueryClient();

export function Web3Provider({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
