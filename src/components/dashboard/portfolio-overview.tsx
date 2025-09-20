
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccount, useBalance } from "wagmi";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { KAIA_GUARD_VAULT_ADDRESS } from "@/contracts/addresses";
import { Wallet } from "lucide-react";

// For demo purposes, we'll use a stable mock price for KAIA to calculate total value.
// In a real-world app, this would come from a price oracle or an API like CoinGecko.
const MOCK_KAIA_PRICE_USD = 0.32;

export function PortfolioOverview() {
  const { address, isConnected } = useAccount();
  const [isClient, setIsClient] = useState(false);

  // Fetch native Kaia balance
  const { data: kaiaBalance, isLoading: isLoadingKaia } = useBalance({ address });

  // Fetch USDT (KIP-7 token) balance
  const { data: usdtBalance, isLoading: isLoadingUsdt } = useBalance({
    address,
    token: KAIA_GUARD_VAULT_ADDRESS, // This is our USDT substitute for the demo
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  const kaiaAmount = kaiaBalance ? parseFloat(kaiaBalance.formatted) : 0;
  const usdtAmount = usdtBalance ? parseFloat(usdtBalance.formatted) : 0;

  const kaiaValueUSD = kaiaAmount * MOCK_KAIA_PRICE_USD;
  const usdtValueUSD = usdtAmount; // Assuming 1 USDT = 1 USD

  const totalValueUSD = kaiaValueUSD + usdtValueUSD;

  const renderContent = () => {
    if (!isClient) {
      return <Skeleton className="h-24 w-full" />;
    }
    if (!isConnected) {
      return <p className="text-lg font-medium text-muted-foreground mt-2">Connect wallet to see balance</p>
    }

    const isLoading = isLoadingKaia || isLoadingUsdt;

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Portfolio Value */}
        <div className="md:col-span-3 p-4 rounded-lg bg-card-foreground/10 flex items-center justify-between">
          <div>
            <p className="text-sm text-primary font-semibold">Total Portfolio Value</p>
            {isLoading ? <Skeleton className="h-10 w-48 mt-1" /> : (
              <p className="text-4xl font-bold font-headline text-primary">
                ${totalValueUSD.toFixed(2)}
              </p>
            )}
          </div>
          <Wallet className="h-12 w-12 text-primary/50" />
        </div>

        {/* Individual Asset Balances */}
        <div className="p-4 rounded-lg bg-card-foreground/5 md:col-span-1">
          <p className="text-sm text-muted-foreground">KAIA Balance</p>
          {isLoadingKaia ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
            <p className="text-2xl font-bold font-headline">
              {kaiaAmount.toFixed(4)} {kaiaBalance?.symbol}
            </p>
          )}
        </div>
        <div className="p-4 rounded-lg bg-card-foreground/5 md:col-span-2">
          <p className="text-sm text-muted-foreground">USDT Balance</p>
          {isLoadingUsdt ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
            <p className="text-2xl font-bold font-headline">
              {usdtAmount.toFixed(2)} {usdtBalance?.symbol || 'USDT'}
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
        <CardDescription>Your current wallet balance on the Kaia network.</CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  )
}
