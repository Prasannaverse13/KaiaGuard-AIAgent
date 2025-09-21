"use client";

import * as React from "react";
import {
  RainbowKitProvider,
  getDefaultConfig,
} from '@rainbow-me/rainbowkit';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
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


const config = getDefaultConfig({
  appName: 'KaiaGuard',
  projectId: 'YOUR_PROJECT_ID', // Replace with your WalletConnect Project ID
  chains: [kaia, baobab, mainnet],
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
