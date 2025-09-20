
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccount, useBalance } from "wagmi";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { Wallet, DollarSign } from "lucide-react";
import { kaia } from "@/lib/web3-provider";

// For demo purposes, we'll use a stable mock price for KAIA to calculate total value.
const MOCK_KAIA_PRICE_USD = 0.32;
// For the simulated multi-chain portfolio view
const SIMULATED_ETH_BALANCE = 2.5;
const SIMULATED_USDT_BALANCE = 10000;
const MOCK_ETH_PRICE_USD = 3500;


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
  
  // Calculate total value based on both real and simulated assets
  const kaiaValueUSD = kaiaAmount * MOCK_KAIA_PRICE_USD;
  const simulatedEthValueUSD = SIMULATED_ETH_BALANCE * MOCK_ETH_PRICE_USD;
  const simulatedUsdtValueUSD = SIMULATED_USDT_BALANCE;
  const totalValueUSD = kaiaValueUSD + simulatedEthValueUSD + simulatedUsdtValueUSD;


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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Real On-Chain Kaia Balance */}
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

            {/* Simulated Off-Chain Assets */}
             <div className="p-4 rounded-lg bg-card-foreground/5 opacity-60">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <DollarSign className="h-4 w-4"/>
                    USDT Balance (Simulated)
                </p>
                <p className="text-2xl font-bold font-headline">
                    ${SIMULATED_USDT_BALANCE.toLocaleString()}
                </p>
            </div>
             <div className="p-4 rounded-lg bg-card-foreground/5 opacity-60">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                     <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22.5L12 15.5M12 22.5L5.5 12.5L12 15.5L12 22.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path><path d="M12 22.5L18.5 12.5L12 15.5L12 22.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path><path d="M12 1.5L5.5 12.5L12 15.5L18.5 12.5L12 1.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path></svg>
                    ETH Balance (Simulated)
                </p>
                 <p className="text-2xl font-bold font-headline">
                    {SIMULATED_ETH_BALANCE.toFixed(2)} ETH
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
