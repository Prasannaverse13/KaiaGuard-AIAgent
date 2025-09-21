"use client";

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Header } from '@/components/layout/header';
import { usePathname } from 'next/navigation';
import liff from '@line/liff';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bot, Shield } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const LIFF_ID = process.env.NEXT_PUBLIC_LIFF_ID || '';

function WalletGate() {
    const { isConnecting } = useAccount();
    
    return (
        <div className="absolute inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <div className="flex flex-col items-center gap-6 p-8 rounded-lg shadow-xl bg-card border">
                 <div className="flex items-center gap-3 text-2xl font-headline font-semibold">
                    <Bot className="h-8 w-8 text-primary" />
                    <span>KaiaGuard</span>
                </div>
                <p className="text-muted-foreground max-w-sm text-center">
                    Please connect your wallet to access the AI-powered dashboard and manage your DeFi positions.
                </p>
                {isConnecting ? (
                  <Skeleton className="h-12 w-48" />
                ) : (
                  <ConnectButton />
                )}
            </div>
        </div>
    )
}


export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isConnected } = useAccount();

  useEffect(() => {
    // Initialize LIFF only if the ID is provided
    if (LIFF_ID) {
      liff.init({ liffId: LIFF_ID })
        .then(() => {
          console.log('LIFF initialized');
        })
        .catch((err: any) => {
          console.error('LIFF initialization failed', err);
        });
    }

    const handlePopState = (event: PopStateEvent) => {
      // Prevent going back only on specific chat/interaction paths within the mini-dapp
      if (pathname.startsWith('/chat')) {
        const isConfirmed = window.confirm('Are you sure you want to leave? Your progress may not be saved.');
        if (!isConfirmed) {
          // Stay on the current page
          history.pushState(null, '', pathname);
        } else {
           // Allow back navigation if confirmed
           history.back();
        }
      }
    };
    
    // Add the event listener when the component mounts
    window.addEventListener('popstate', handlePopState);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [pathname]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="relative p-4 lg:p-6">
            {!isConnected && <WalletGate />}
            <div className={!isConnected ? 'blur-sm pointer-events-none' : ''}>
                {children}
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
