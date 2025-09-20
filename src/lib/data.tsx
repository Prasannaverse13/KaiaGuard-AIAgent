import { DollarSign, Zap, BarChart, ShieldCheck } from 'lucide-react';

export type Protocol = {
  id: string;
  name: string;
  logo: React.ReactNode;
  apy: number;
  tvl: number; // in millions
  risk: 'Low' | 'Medium' | 'High'; // Kept for categorical reference
  riskScore: number; // New dynamic score from 1-10
  audit: boolean;
  liquidity: number; // in millions
  decentralizationScore: number; // from 1-10
  financialStabilityScore: number; // from 1-10
  historicalPerformance: string;
  sentimentAnalysis: string;
  currentSentimentScore: number;
  sentimentTrend: { time: string; value: number }[];
  flaggedKeywords: { keyword: string; count: number }[];
};

export const protocols: Protocol[] = [
  {
    id: 'aqua-protocol',
    name: 'Aqua Protocol',
    logo: <DollarSign className="text-blue-400" />,
    apy: 12.5,
    tvl: 150,
    risk: 'Low',
    riskScore: 2.1,
    audit: true,
    liquidity: 75,
    decentralizationScore: 8,
    financialStabilityScore: 9,
    historicalPerformance: "Stable performance with 99.9% uptime over the last 12 months. Minor volatility during market stress events.",
    sentimentAnalysis: "Generally positive sentiment, praised for security and stable yields. Some community concern about centralization of governance.",
    currentSentimentScore: 0.8,
    sentimentTrend: [
      { time: "24h", value: 0.7 }, { time: "12h", value: 0.75 }, { time: "6h", value: 0.82 }, { time: "now", value: 0.8 }
    ],
    flaggedKeywords: [{ keyword: "partnership", count: 12 }, { keyword: "audit", count: 8 }],
  },
  {
    id: 'bolt-finance',
    name: 'Bolt Finance',
    logo: <Zap className="text-yellow-400" />,
    apy: 25.2,
    tvl: 45,
    risk: 'High',
    riskScore: 8.5,
    audit: false,
    liquidity: 15,
    decentralizationScore: 4,
    financialStabilityScore: 3,
    historicalPerformance: "High returns but experienced one major exploit 6 months ago, leading to a temporary 40% TVL drop. Uptime is 95%.",
    sentimentAnalysis: "Mixed sentiment. High-yield seekers are bullish, but many users are cautious due to the lack of a recent audit and past exploit.",
    currentSentimentScore: 0.4,
    sentimentTrend: [
      { time: "24h", value: 0.5 }, { time: "12h", value: 0.45 }, { time: "6h", value: 0.38 }, { time: "now", value: 0.4 }
    ],
    flaggedKeywords: [{ keyword: "exploit", count: 25 }, { keyword: "risk", count: 15 }],
  },
  {
    id: 'terra-yield',
    name: 'Terra Yield',
    logo: <BarChart className="text-green-400" />,
    apy: 18.7,
    tvl: 80,
    risk: 'Medium',
    riskScore: 6.2,
    audit: true,
    liquidity: 40,
    decentralizationScore: 6,
    financialStabilityScore: 7,
    historicalPerformance: "Consistent yields, but has faced minor liquidity crunches during high withdrawal periods. Uptime is 98%.",
    sentimentAnalysis: "Positive sentiment around its innovative yield strategies, but some influencers have raised concerns about its complex smart contract architecture.",
    currentSentimentScore: 0.6,
    sentimentTrend: [
      { time: "24h", value: 0.65 }, { time: "12h", value: 0.7 }, { time: "6h", value: 0.55 }, { time: "now", value: 0.6 }
    ],
    flaggedKeywords: [{ keyword: "complex", count: 9 }, { keyword: "innovative", count: 18 }],
  },
  {
    id: 'stable-pool',
    name: 'Stable Pool',
    logo: <ShieldCheck className="text-gray-400" />,
    apy: 8.1,
    tvl: 250,
    risk: 'Low',
    riskScore: 1.5,
    audit: true,
    liquidity: 200,
    decentralizationScore: 7,
    financialStabilityScore: 10,
    historicalPerformance: "Extremely stable with no major incidents. Known for its conservative but reliable returns. 100% uptime.",
    sentimentAnalysis: "Very positive sentiment focused on security and reliability. Often called the 'safest bet' in the ecosystem.",
    currentSentimentScore: 0.9,
    sentimentTrend: [
      { time: "24h", value: 0.9 }, { time: "12h", value: 0.92 }, { time: "6h", value: 0.91 }, { time: "now", value: 0.9 }
    ],
    flaggedKeywords: [{ keyword: "safe", count: 32 }, { keyword: "reliable", count: 21 }],
  },
];
