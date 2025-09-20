"use client";

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Header } from '@/components/layout/header';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const preventGoBack = (event: PopStateEvent) => {
      // Only show confirmation on the main dashboard page
      if (window.location.pathname === '/dashboard') {
        const isConfirmed = window.confirm('Are you sure you want to leave? Your progress may not be saved.');
        if (!isConfirmed) {
          history.pushState(null, '', window.location.pathname);
        } else {
          // If the user confirms, we allow them to navigate away.
          // The browser will handle the back navigation.
        }
      }
    };
    
    // Set up the initial state to block back navigation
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
