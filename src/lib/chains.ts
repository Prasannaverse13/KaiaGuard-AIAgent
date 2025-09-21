import type { Chain } from "viem";

export const kaia = {
  id: 8217,
  name: 'Kaia Mainnet',
  nativeCurrency: { name: 'Kaia', symbol: 'KAIA', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://public-en.node.kaia.io'] },
  },
  blockExplorers: {
    default: { name: 'KAIAScan', url: 'https://kaiascan.io' },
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
    default: { name: 'Baobab KAIAScan', url: 'https://baobab.kaiascan.io' },
  },
  testnet: true,
} as const satisfies Chain;
