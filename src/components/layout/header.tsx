'use client';

import React, { useState, useEffect } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Wallet, LogOut, ChevronDown } from 'lucide-react';
import { useAccount, useDisconnect } from 'wagmi';

// A type for the injected provider for better type safety
interface BitkeepProvider {
  isBitKeep: boolean;
  request: (args: { method: string; params?: any[] }) => Promise<any>;
  on: (event: string, handler: (args: any) => void) => void;
  removeListener: (event: string, handler: (args: any) => void) => void;
}

declare global {
  interface Window {
    bitkeep?: {
      ethereum?: BitkeepProvider;
    };
  }
}

export function Header() {
  // We can still use useAccount to get address if wagmi is connected by other means,
  // but we will manage our own connection state for the button.
  const { address: wagmiAddress, isConnected: isWagmiConnected } = useAccount();
  const { disconnect: wagmiDisconnect } = useDisconnect();

  const [account, setAccount] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Sync with wagmi's state if it's connected
    if (isWagmiConnected && wagmiAddress) {
      setAccount(wagmiAddress);
    }
    // Listen for account changes from Bitget Wallet
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length > 0) {
        setAccount(accounts[0]);
      } else {
        setAccount(null);
        wagmiDisconnect();
      }
    };

    const provider = window.bitkeep?.ethereum;
    if (provider) {
      provider.on('accountsChanged', handleAccountsChanged);

      // Check for already connected account on page load
      provider.request({ method: 'eth_accounts' }).then(accounts => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        }
      });
    }
    
    return () => {
      if (provider) {
        provider.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, [isWagmiConnected, wagmiAddress, wagmiDisconnect]);


  const handleConnect = async () => {
    setError(null);
    if (window.bitkeep && window.bitkeep.ethereum) {
      try {
        const accounts = await window.bitkeep.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);
      } catch (err) {
        console.error("User rejected the request:", err);
        setError("Connection rejected by user.");
      }
    } else {
      setError("Bitget Wallet not found! Please install the extension.");
      alert("Bitget Wallet not found! Please install the extension.");
    }
  };

  const handleDisconnect = () => {
    // There's no standard "disconnect" method for injected providers,
    // so we just clear our state. Wagmi's disconnect will also be called.
    setAccount(null);
    wagmiDisconnect();
  };

  const truncateAddress = (addr: string) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-headline font-semibold">Dashboard</h1>
      </div>
      {account ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Wallet className="mr-2 h-4 w-4" />
              <span>{truncateAddress(account)}</span>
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
    </header>
  );
}
