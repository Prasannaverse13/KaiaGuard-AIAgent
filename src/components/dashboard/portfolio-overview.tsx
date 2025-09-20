"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccount, useBalance } from "wagmi";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { kaia } from "@/lib/web3-provider";
import { mainnet } from "viem/chains";

// --- Real-world Demo Configuration ---
// For a compelling demo, we use a mock price for KAIA and representative balances
// for off-chain assets to calculate a total portfolio value.
const MOCK_KAIA_PRICE_USD = 0.32;
const DEMO_USDT_BALANCE = 10000;
const MOCK_ETH_PRICE_USD = 3500;


export function PortfolioOverview() {
  const { address, isConnected } = useAccount();
  const [isClient, setIsClient] = useState(false);

  // Fetch the REAL native Kaia balance from the user's connected wallet
  const { data: kaiaBalance, isLoading: isLoadingKaia } = useBalance({ 
    address,
    chainId: kaia.id,
  });

  // Fetch the REAL native ETH balance from the user's connected wallet
  const { data: ethBalance, isLoading: isLoadingEth } = useBalance({ 
    address,
    chainId: mainnet.id,
  });


  useEffect(() => {
    setIsClient(true);
  }, []);

  // --- Value Calculation ---
  const kaiaAmount = kaiaBalance ? parseFloat(kaiaBalance.formatted) : 0;
  const ethAmount = ethBalance ? parseFloat(ethBalance.formatted) : 0;
  
  const kaiaValueUSD = kaiaAmount * MOCK_KAIA_PRICE_USD;
  const ethValueUSD = ethAmount * MOCK_ETH_PRICE_USD;
  const totalValueUSD = kaiaValueUSD + DEMO_USDT_BALANCE + ethValueUSD;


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
            {isLoadingKaia || isLoadingEth ? <Skeleton className="h-10 w-48 mt-1" /> : (
              <p className="text-4xl font-bold font-headline text-primary">
                ${totalValueUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            )}
          </div>
          <Wallet className="h-12 w-12 text-primary/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Real On-Chain Balance */}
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
            
            {/* Simulated Off-Chain Balances for Demo */}
             <div className="p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <svg className="h-4 w-4 text-green-500" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M17.33,17.76V16.29h4.37v2.11H17.33v2.85H16.09V18.4H11.5v-2.1H16.1V13.52h1.23Z"/></svg>
                    USDT Balance (Simulated)
                </p>
                <p className="text-xl font-bold font-headline">
                   ${DEMO_USDT_BALANCE.toLocaleString()}
                </p>
            </div>
             <div className="p-4 rounded-lg bg-card-foreground/5">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <svg className="h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" fill="currentColor"><path d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"/></svg>
                    ETH Balance (On-Chain)
                </p>
                 {isLoadingEth ? <Skeleton className="h-8 w-3/4 mt-1" /> : (
                    <p className="text-xl font-bold font-headline">
                    {ethAmount.toFixed(4)} ETH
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
