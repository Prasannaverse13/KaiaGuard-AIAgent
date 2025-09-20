
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccount, useBalance } from "wagmi";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { KAIA_GUARD_VAULT_ADDRESS } from "@/contracts/addresses";

export function PortfolioOverview() {
  const { address, isConnected } = useAccount();
  
  // Fetch native Kaia balance
  const { data: kaiaBalance, isLoading: isLoadingKaia } = useBalance({
    address,
  });

  // Fetch USDT (KIP-7 token) balance
  const { data: usdtBalance, isLoading: isLoadingUsdt } = useBalance({
    address,
    token: KAIA_GUARD_VAULT_ADDRESS, // Using the vault address which is a KIP7 token for demo
  });

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const formattedKaiaBalance = kaiaBalance ? parseFloat(kaiaBalance.formatted).toFixed(4) : '0';
  
  // If the fetched USDT balance is zero or undefined, use a mock balance for the demo.
  const effectiveUsdtBalance = usdtBalance && parseFloat(usdtBalance.formatted) > 0 ? usdtBalance : { formatted: '5000.00', symbol: 'USDT' };
  const formattedUsdtBalance = parseFloat(effectiveUsdtBalance.formatted).toFixed(2);
  const usdtSymbol = usdtBalance?.symbol || 'USDT';


  const renderContent = () => {
    if (!isClient) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      );
    }
    if (!isConnected) {
      return <p className="text-lg font-medium text-muted-foreground mt-2">Connect wallet to see balance</p>
    }
    return (
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-card-foreground/5">
            <p className="text-sm text-muted-foreground">KAIA Balance</p>
             {isLoadingKaia ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
                <p className="text-2xl font-bold font-headline">
                  {formattedKaiaBalance} {kaiaBalance?.symbol}
                </p>
             )}
          </div>
           <div className="p-4 rounded-lg bg-card-foreground/5">
            <p className="text-sm text-muted-foreground">USDT Balance</p>
             {isLoadingUsdt ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
                <p className="text-2xl font-bold font-headline">
                  {formattedUsdtBalance} {usdtSymbol}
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
        <CardDescription>Your current wallet balance.</CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  )
}
