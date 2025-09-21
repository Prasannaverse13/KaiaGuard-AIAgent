"use client";

import * as React from "react";
import {
  RainbowKitProvider,
  connectorsForWallets,
} from '@rainbow-me/rainbowkit';
import {
  rainbowWallet,
  walletConnectWallet,
  injectedWallet,
  metaMaskWallet,
  coinbaseWallet,
  safeWallet,
  oneInchWallet,
  argentWallet,
  backpackWallet,
  berasigWallet,
  bestWallet,
  binanceWallet,
  bitgetWallet,
  bifrostWallet,
  bitskiWallet,
  bitverseWallet,
  bloomWallet,
  braveWallet,
  bybitWallet,
  coin98Wallet,
  coreWallet,
  dawnWallet,
  enkryptWallet,
  foxWallet,
  frameWallet,
  frontierWallet,
  gateWallet,
  imTokenWallet,
  iopayWallet,
  kaiaWallet,
  kaikasWallet,
  krakenWallet,
  kresusWallet,
  ledgerWallet,
  magicEdenWallet,
  mewWallet,
  okxWallet,
  omniWallet,
  oneKeyWallet,
  paraSwapWallet,
  phantomWallet,
  rabbyWallet,
  ramperWallet,
  roninWallet,
  safeheronWallet,
  tahoWallet,
  talismanWallet,
  tokenaryWallet,
  tokenPocketWallet,
  trustWallet,
  uniswapWallet,
  valoraWallet,
  xdefiWallet,
  xPortalWallet,
  zerionWallet,
  zilPayWallet,
  wigwamWallet,
} from '@rainbow-me/rainbowkit/wallets';
import { createConfig, WagmiProvider, http } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Chain } from "viem";
import { mainnet } from "viem/chains";
import { useMounted } from "@/hooks/use-mounted";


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

const connectors = connectorsForWallets(
  [
    {
      groupName: 'Suggested',
      wallets: [
        injectedWallet,
        kaiaWallet,
        kaikasWallet,
        metaMaskWallet,
        coinbaseWallet,
        walletConnectWallet,
        rainbowWallet,
      ],
    },
    {
      groupName: 'More Wallets',
      wallets: [
        safeWallet,
        bitgetWallet,
        ledgerWallet,
        trustWallet,
        zerionWallet,
        argentWallet,
        braveWallet,
        okxWallet,
        phantomWallet,
        rabbyWallet,
        oneInchWallet,
        backpackWallet,
        berasigWallet,
        bestWallet,
        binanceWallet,
        bifrostWallet,
        bitskiWallet,
        bitverseWallet,
        bloomWallet,
        bybitWallet,
        coin98Wallet,
        coreWallet,
        dawnWallet,
        enkryptWallet,
        foxWallet,
        frameWallet,
        frontierWallet,
        gateWallet,
        imTokenWallet,
        iopayWallet,
        krakenWallet,
        kresusWallet,
        magicEdenWallet,
        mewWallet,
        okxWallet,
        omniWallet,
        oneKeyWallet,
        paraSwapWallet,
        phantomWallet,
        rabbyWallet,
        ramperWallet,
        roninWallet,
        safeheronWallet,
        tahoWallet,
        talismanWallet,
        tokenaryWallet,
        tokenPocketWallet,
        trustWallet,
        uniswapWallet,
        valoraWallet,
        xdefiWallet,
        xPortalWallet,
        zilPayWallet,
        wigwamWallet,
      ],
    },
  ],
  {
    appName: 'KaiaGuard',
    projectId,
  }
);


const wagmiConfig = createConfig({
  connectors,
  chains,
  ssr: true,
  transports: {
    [kaia.id]: http(),
    [baobab.id]: http(),
    [mainnet.id]: http(),
  }
});

const queryClient = new QueryClient();

export function Web3Provider({ children }: { children: React.ReactNode }) {
    const isMounted = useMounted();

    return (
        <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider client={queryClient}>
            <RainbowKitProvider>
            {isMounted && children}
            </RainbowKitProvider>
        </QueryClientProvider>
        </WagmiProvider>
    );
}
