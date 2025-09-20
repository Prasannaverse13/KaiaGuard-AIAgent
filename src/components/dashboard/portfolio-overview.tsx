"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAccount, useBalance } from "wagmi";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";

export function PortfolioOverview() {
  const { address, isConnected } = useAccount();
  const { data: balance, isLoading } = useBalance({
    address,
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const formattedBalance = balance ? parseFloat(balance.formatted).toFixed(4) : '0';

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Overview</CardTitle>
        <CardDescription>Your current wallet balance.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="p-4 rounded-lg bg-card-foreground/5">
          <p className="text-sm text-muted-foreground">Total Value</p>
          {!isClient || isLoading ? (
             <Skeleton className="h-8 w-3/4 mt-1" />
          ) : isConnected ? (
            <p className="text-2xl font-bold font-headline">
              {formattedBalance} {balance?.symbol}
            </p>
          ) : (
             <p className="text-lg font-medium text-muted-foreground mt-2">Connect wallet to see balance</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
