'use client';

import React, { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import liff from '@line/liff';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';


export function Header() {
  const [isClient, setIsClient] = useState(false);
  const [isInLiff, setIsInLiff] = useState(false);
  const { isConnected } = useAccount();

  useEffect(() => {
    setIsClient(true);
    if (liff.isInClient()) {
      setIsInLiff(true);
    }
  }, []);
  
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
       {shouldShowWalletUI && (
        <div>
           <ConnectButton />
        </div>
      )}
    </header>
  );
}
