import { DollarSign, Zap, BarChart, ShieldCheck } from 'lucide-react';
import type { ChartConfig } from '@/components/ui/chart';

export type Protocol = {
  id: string;
  name: string;
  logo: React.ReactNode;
  apy: number;
  tvl: number; // in millions
  risk: 'Low' | 'Medium' | 'High';
  audit: boolean;
  liquidity: number; // in millions
  historicalPerformance: string;
  sentimentAnalysis: string;
  currentSentimentScore: number;
};

export const protocols: Protocol[] = [
  {
    id: 'aqua-protocol',
    name: 'Aqua Protocol',
    logo: <DollarSign className="text-blue-400" />,
    apy: 12.5,
    tvl: 150,
    risk: 'Low',
    audit: true,
    liquidity: 75,
    historicalPerformance: "Stable performance with 99.9% uptime over the last 12 months. Minor volatility during market stress events.",
    sentimentAnalysis: "Generally positive sentiment, praised for security and stable yields. Some community concern about centralization of governance.",
    currentSentimentScore: 0.8,
  },
  {
    id: 'bolt-finance',
    name: 'Bolt Finance',
    logo: <Zap className="text-yellow-400" />,
    apy: 25.2,
    tvl: 45,
    risk: 'High',
    audit: false,
    liquidity: 15,
    historicalPerformance: "High returns but experienced one major exploit 6 months ago, leading to a temporary 40% TVL drop. Uptime is 95%.",
    sentimentAnalysis: "Mixed sentiment. High-yield seekers are bullish, but many users are cautious due to the lack of a recent audit and past exploit.",
    currentSentimentScore: 0.4,
  },
  {
    id: 'terra-yield',
    name: 'Terra Yield',
    logo: <BarChart className="text-green-400" />,
    apy: 18.7,
    tvl: 80,
    risk: 'Medium',
    audit: true,
    liquidity: 40,
    historicalPerformance: "Consistent yields, but has faced minor liquidity crunches during high withdrawal periods. Uptime is 98%.",
    sentimentAnalysis: "Positive sentiment around its innovative yield strategies, but some influencers have raised concerns about its complex smart contract architecture.",
    currentSentimentScore: 0.6,
  },
  {
    id: 'stable-pool',
    name: 'Stable Pool',
    logo: <ShieldCheck className="text-gray-400" />,
    apy: 8.1,
    tvl: 250,
    risk: 'Low',
    audit: true,
    liquidity: 200,
    historicalPerformance: "Extremely stable with no major incidents. Known for its conservative but reliable returns. 100% uptime.",
    sentimentAnalysis: "Very positive sentiment focused on security and reliability. Often called the 'safest bet' in the ecosystem.",
    currentSentimentScore: 0.9,
  },
];

export const portfolioData = {
  totalValue: 12345.67,
  netApy: 15.3,
  allocation: [
    { name: 'Aqua Protocol', value: 4000, fill: 'hsl(var(--chart-1))' },
    { name: 'Bolt Finance', value: 3000, fill: 'hsl(var(--chart-2))' },
    { name: 'Terra Yield', value: 2000, fill: 'hsl(var(--chart-3))' },
    { name: 'Stable Pool', value: 3345.67, fill: 'hsl(var(--chart-4))' },
  ],
};

export const portfolioChartConfig = {
  value: { label: "Value (USD)" },
  'Aqua Protocol': { label: 'Aqua Protocol', color: 'hsl(var(--chart-1))' },
  'Bolt Finance': { label: 'Bolt Finance', color: 'hsl(var(--chart-2))' },
  'Terra Yield': { label: 'Terra Yield', color: 'hsl(var(--chart-3))' },
  'Stable Pool': { label: 'Stable Pool', color: 'hsl(var(--chart-4))' },
} satisfies ChartConfig
