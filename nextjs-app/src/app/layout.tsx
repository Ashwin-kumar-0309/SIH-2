import type { Metadata, Viewport } from 'next';
import { Inter, Fira_Code } from 'next/font/google';
// import { ClerkProvider } from '@clerk/nextjs'; // Temporarily disabled - see .env.local for setup
import './globals.css';
import { Providers } from '@/components/providers';
import { Toaster } from 'sonner';
import { PageTransition } from '@/components/ui/page-transition';
import { GradientBackground } from '@/components/ui/gradient-background';
import { TopLoadingBar } from '@/components/ui/top-loading-bar';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
});

const firaCode = Fira_Code({ 
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Crypto Firmware Analyzer | AI-Powered Binary Analysis',
  description: 'AI/ML-Based Identification of Cryptographic Primitives and Protocols in Multi-Architecture Firmware Binaries',
  keywords: ['cryptography', 'firmware', 'binary analysis', 'AI', 'machine learning', 'security'],
  authors: [{ name: 'SIH 2024 Team' }],
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#00d4ff',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased bg-cyber-900 text-cyber-50`}>
        <GradientBackground />
        <TopLoadingBar />
        <Providers>
          <PageTransition>
            {children}
          </PageTransition>
          <Toaster 
            theme="dark"
            position="top-right"
            toastOptions={{
              className: 'cyber-border glass-effect',
              style: {
                background: 'rgba(10, 14, 39, 0.8)',
                color: '#e2e8f0',
                border: '1px solid rgba(0, 212, 255, 0.3)',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
