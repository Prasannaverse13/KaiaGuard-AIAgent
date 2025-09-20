

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccount, useBalance } from "wagmi";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { kaia } from "@/lib/web3-provider";

// For demo purposes, we'll use a stable mock price for KAIA to calculate total value.
const MOCK_KAIA_PRICE_USD = 0.32;


export function PortfolioOverview() {
  const { address, isConnected } = useAccount();
  const [isClient, setIsClient] = useState(false);

  // Fetch native Kaia balance
  const { data: kaiaBalance, isLoading: isLoadingKaia } = useBalance({ 
    address,
    chainId: kaia.id,
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  const kaiaAmount = kaiaBalance ? parseFloat(kaiaBalance.formatted) : 0;
  const totalValueUSD = kaiaAmount * MOCK_KAIA_PRICE_USD;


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
            {isLoadingKaia ? <Skeleton className="h-10 w-48 mt-1" /> : (
              <p className="text-4xl font-bold font-headline text-primary">
                ${totalValueUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            )}
          </div>
          <Wallet className="h-12 w-12 text-primary/50" />
        </div>

        <div className="p-4 rounded-lg bg-card-foreground/5">
            <p className="text-sm text-muted-foreground flex items-center gap-2">
                <img src="https://assets.coingecko.com/coins/images/34321/small/kaia.jpeg?1719543976" alt="KAIA" className="h-4 w-4" />
                Native KAIA Balance (On-Chain)
            </p>
            {isLoadingKaia ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
                <p className="text-2xl font-bold font-headline">
                {kaiaAmount.toFixed(4)} {kaiaBalance?.symbol}
                </p>
            )}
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
