"use client";

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Header } from '@/components/layout/header';
import { usePathname } from 'next/navigation';
import liff from '@line/liff';

// TODO: Replace with your actual LIFF ID from the LINE Developers Console
const LIFF_ID = process.env.NEXT_PUBLIC_LIFF_ID || '';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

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

    const preventGoBack = (event: PopStateEvent) => {
      if (window.location.pathname === '/dashboard') {
        const isConfirmed = window.confirm('Are you sure you want to leave? Your progress may not be saved.');
        if (!isConfirmed) {
          history.pushState(null, '', window.location.pathname);
        }
      }
    };
    
    if (window.location.pathname === '/dashboard') {
      history.pushState(null, '', window.location.pathname);
    }

    window.addEventListener('popstate', preventGoBack);

    return () => {
      window.removeEventListener('popstate', preventGoBack);
    };
  }, [pathname]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
