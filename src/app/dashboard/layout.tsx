'use client';

import type { ReactNode } from 'react';
import { SidebarProvider, Sidebar, SidebarInset, SidebarRail } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Header } from '@/components/layout/header';
import { Web3Provider } from '@/components/layout/web3-provider';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';


function WalletGate({ children }: { children: ReactNode }) {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Connect Your Wallet</h2>
          <p className="text-muted-foreground mb-4">Please connect your wallet to access the dashboard.</p>
          <ConnectButton />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}


function DashboardLayoutContent({ children }: { children: ReactNode }) {
    return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="relative flex-1 p-4 lg:p-6">
            <WalletGate>
                {children}
            </WalletGate>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Web3Provider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Web3Provider>
  )
}
