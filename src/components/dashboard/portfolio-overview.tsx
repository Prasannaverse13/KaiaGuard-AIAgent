"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccount, useBalance } from "wagmi";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { kaia } from "@/lib/web3-provider";

// --- Price Approximations ---
// In a full production app, these would be from a real-time oracle.
const KAIA_PRICE_USD = 0.32;
const ETH_PRICE_USD = 3500;
const USDT_PRICE_USD = 1.00;

// --- Simulated Balances for Demo ---
// We use static balances for non-native assets to ensure the UI is rich for demos
// without the complexity of multi-chain balance fetching in a dev environment.
const DEMO_ETH_BALANCE = 2.5;
const DEMO_USDT_BALANCE = 10000;


export function PortfolioOverview() {
  const { address, isConnected } = useAccount();
  const [isClient, setIsClient] = useState(false);

  // Fetch the REAL native Kaia balance from the user's connected wallet
  const { data: kaiaBalance, isLoading: isLoadingKaia } = useBalance({ 
    address,
    chainId: kaia.id,
    enabled: !!address, // <-- FIX: Only enable query when address is available
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  // --- Value Calculation ---
  const kaiaAmount = kaiaBalance ? parseFloat(kaiaBalance.formatted) : 0;
  
  const kaiaValueUSD = kaiaAmount * KAIA_PRICE_USD;
  const ethValueUSD = DEMO_ETH_BALANCE * ETH_PRICE_USD;
  const usdtValueUSD = DEMO_USDT_BALANCE * USDT_PRICE_USD;
  
  const totalValueUSD = kaiaValueUSD + ethValueUSD + usdtValueUSD;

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
             <p className="text-4xl font-bold font-headline text-primary">
                ${totalValueUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
          </div>
          <Wallet className="h-12 w-12 text-primary/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <img src="https://assets.coingecko.com/coins/images/34321/small/kaia.jpeg?1719543976" alt="KAIA" className="h-4 w-4" />
                    Native KAIA Balance (On-Chain)
                </p>
                {isLoadingKaia ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
                    <p className="text-xl font-bold font-headline">
                    {kaiaAmount.toFixed(4)} {kaiaBalance?.symbol}
                    </p>
                )}
            </div>
            
             <div className="p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                     <svg className="h-4 w-4 text-green-500" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M16,32C7.163,32,0,24.837,0,16S7.163,0,16,0s16,7.163,16,16S24.837,32,16,32z M13.883,21.328h4.234v-2.117h-4.234V21.328z M13.883,18.023h4.234v-7.406h-4.234V18.023z"/></svg>
                    USDT Balance (Simulated)
                </p>
                <p className="text-xl font-bold font-headline">
                    ${DEMO_USDT_BALANCE.toLocaleString()}
                </p>
            </div>

             <div className="p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <svg className="h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" fill="currentColor"><path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/></svg>
                    ETH Balance (Simulated)
                </p>
                <p className="text-xl font-bold font-headline">
                   {DEMO_ETH_BALANCE.toFixed(2)} ETH
                </p>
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
