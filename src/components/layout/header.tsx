'use client';

import React, { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Wallet, LogOut, ChevronDown } from 'lucide-react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { Skeleton } from '@/components/ui/skeleton';
import liff from '@line/liff';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const [isClient, setIsClient] = useState(false);
  const [isInLiff, setIsInLiff] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (liff.isInClient()) {
      setIsInLiff(true);
    }
  }, []);

  const handleConnect = () => {
    const injectedConnector = connectors.find(
        (c) => c.id === 'injected'
    );
    if (injectedConnector) {
      connect({ connector: injectedConnector });
    } else {
        connect();
    }
  };

  const handleDisconnect = () => {
    disconnect();
  };

  const truncateAddress = (addr: string) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  }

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
        <>
          {isConnected && address ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Wallet className="mr-2 h-4 w-4" />
                  <span>{truncateAddress(address)}</span>
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleDisconnect}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Disconnect</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={handleConnect}>
              <Wallet className="mr-2 h-4 w-4" />
              Connect Wallet
            </Button>
          )}
        </>
      )}
    </header>
  );
}
