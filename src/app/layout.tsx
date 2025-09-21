import type {Metadata} from 'next';
import './globals.css';
import '@rainbow-me/rainbowkit/styles.css';
import { Toaster } from "@/components/ui/toaster"
import { Web3Provider } from '@/components/layout/web3-provider';


export const metadata: Metadata = {
  title: 'KaiaGuard | Mini Dapp',
  description: 'AI-powered stablecoin management service on the Kaia network.',
  openGraph: {
    title: 'KaiaGuard | Mini Dapp',
    description: 'AI-powered stablecoin management service on the Kaia network.',
    url: 'https://kaiaguard.example.com', // Replace with your actual domain
    siteName: 'KaiaGuard',
    images: [
      {
        url: 'https://kaiaguard.example.com/og-image.png', // Replace with your actual OG image URL
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script src="https://static.line-scdn.net/liff/edge/2/sdk.js" charSet="utf-8"></script>
      </head>
      <body className="font-body antialiased">
        <Web3Provider>
          {children}
          <Toaster />
        </Web3Provider>
      </body>
    </html>
  );
}
