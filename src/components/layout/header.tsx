'use client';

import React, { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAccount } from 'wagmi';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import liff from '@line/liff';
import { useConnect, useDisconnect } from 'wagmi';
import { injected } from 'wagmi/connectors'

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const [isClient, setIsClient] = useState(false);
  const [isInLiff, setIsInLiff] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (liff.isInClient()) {
      setIsInLiff(true);
    }
  }, []);

  const WalletButton = () => {
    if (isConnected) {
      return (
        <Button onClick={() => disconnect()}>
          {`${address?.slice(0, 6)}...${address?.slice(-4)}`}
        </Button>
      );
    }
    return <Button onClick={() => connect({ connector: injected() })}>Connect Wallet</Button>;
  };
  
  // Hide the entire wallet connect UI when in the LIFF client
  const shouldShowWalletUI = !isInLiff;


  if (!isClient) {
    return (
       <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="md:hidden" />
          <h1 className="text-lg font-headline font-semibold">Dashboard</h1>
        </div>
        {shouldShowWalletUI && <Skeleton className="h-10 w-48" />}
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-headline font-semibold">Dashboard</h1>
      </div>
      {shouldShowWalletUI && <WalletButton />}
    </header>
  );
}
