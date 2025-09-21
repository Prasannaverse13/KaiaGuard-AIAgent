"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccount, useBalance } from "wagmi";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { kaia } from "@/lib/chains";
import { mainnet } from "viem/chains";

// --- Token Addresses ---
const USDT_MAINNET_ADDRESS = '0xdAC17F958D2ee523a2206206994597C13D831ec7';


// --- Price Approximations (Simulated API) ---
// In a full production app, this would be from a real-time price oracle API.
async function getAssetPrices() {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    kaia: 0.32,
    eth: 3500,
    usdt: 1.00,
  };
}


export function PortfolioOverview() {
  const { address, isConnected } = useAccount();
  const [isClient, setIsClient] = useState(false);
  const [prices, setPrices] = useState({ kaia: 0, eth: 0, usdt: 0 });

  useEffect(() => {
    setIsClient(true);
    getAssetPrices().then(setPrices);
  }, []);

  // --- Balance Fetching ---
  const { data: kaiaBalance, isLoading: isLoadingKaia } = useBalance({
    address,
    chainId: kaia.id,
    enabled: isConnected && !!address,
  });

  const { data: ethBalance, isLoading: isLoadingEth } = useBalance({
    address,
    // By not specifying a chainId, useBalance defaults to the native asset of the currently connected chain
    enabled: isConnected && !!address,
  });

  const { data: usdtBalance, isLoading: isLoadingUsdt } = useBalance({
    address,
    chainId: mainnet.id,
    token: USDT_MAINNET_ADDRESS,
    enabled: isConnected && !!address,
  });


  // --- Value Calculation ---
  const kaiaAmount = kaiaBalance ? parseFloat(kaiaBalance.formatted) : 0;
  const ethAmount = ethBalance ? parseFloat(ethBalance.formatted) : 0;
  const usdtAmount = usdtBalance ? parseFloat(usdtBalance.formatted) : 0;

  const kaiaValueUSD = kaiaAmount * prices.kaia;
  const ethValueUSD = ethAmount * prices.eth;
  const usdtValueUSD = usdtAmount * prices.usdt;

  const totalValueUSD = kaiaValueUSD + ethValueUSD + usdtValueUSD;
  const isLoadingTotal = isLoadingKaia || isLoadingEth || isLoadingUsdt;

  const renderContent = () => {
    if (!isClient) {
      return <Skeleton className="h-40 w-full" />;
    }
    if (!isConnected) {
      return <p className="text-lg font-medium text-muted-foreground mt-2">Connect wallet to see portfolio</p>
    }

    return (
      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-card-foreground/10 flex items-center justify-between">
          <div>
            <p className="text-sm text-primary font-semibold">Total Portfolio Value</p>
             {isLoadingTotal ? (
                <Skeleton className="h-12 w-48 mt-1" />
             ) : (
                <p className="text-4xl font-bold font-headline text-primary">
                    ${totalValueUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
             )}
          </div>
          <Wallet className="h-12 w-12 text-primary/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <img src="https://assets.coingecko.com/coins/images/34321/small/kaia.jpeg?1719543976" alt="KAIA" className="h-4 w-4" />
                    Native KAIA Balance
                </p>
                {isLoadingKaia ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
                    <p className="text-xl font-bold font-headline">
                    {kaiaAmount.toFixed(4)} {kaiaBalance?.symbol}
                    </p>
                )}
            </div>

             <div className="p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                     <svg className="h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" fill="currentColor"><path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/></svg>
                    ETH Balance (Connected Chain)
                </p>
                {isLoadingEth ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
                  <p className="text-xl font-bold font-headline">
                     {ethAmount.toFixed(4)} {ethBalance?.symbol}
                  </p>
                )}
            </div>

            <div className="p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <svg className="h-4 w-4 text-green-500" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M16,32C7.163,32,0,24.837,0,16S7.163,0,16,0s16,7.163,16,16S24.837,32,16,32z M13.883,21.328h4.234v-2.117h-4.234V21.328z M13.883,18.023h4.234v-7.406h-4.234V18.023z"/></svg>
                    USDT Balance (Mainnet)
                </p>
                {isLoadingUsdt ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
                  <p className="text-xl font-bold font-headline">
                      ${usdtAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                )}
            </div>

        </div>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Overview</CardTitle>
        <CardDescription>Your total estimated portfolio value across all assets.</CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  )
}
