import { TopNavbar } from '@/components/TopNavbar';
import UmamiAnalytics from '@/components/analytics/UmamiAnalytics';
import Footer from '@/components/common/Footer';
import GlobalGuidelines from '@/components/common/GlobalGuidelines';
import { ThemeProvider } from '@/components/common/ThemeProviders';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { Analytics } from '@vercel/analytics/next';
import { GeistMono } from 'geist/font/mono';
import ReactLenis from 'lenis/react';
import { ViewTransitions } from 'next-view-transitions';
import localFont from 'next/font/local';

import './globals.css';

// GeistPixelCircle â€” for headings & key labels
const geistPixelCircle = localFont({
  src: '../../public/fonts/GeistPixel-Circle.woff2',
  variable: '--font-geist-pixel',
  display: 'swap',
});

export const metadata = getMetadata('/');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <head />
        <body
          className={`${geistPixelCircle.variable} ${GeistMono.variable} ${GeistMono.className} antialiased`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ReactLenis root>
              <UmamiAnalytics />
              <TopNavbar />

              {/* Outer content container with horizontal scroll protection and vertical lines */}
              <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
                <GlobalGuidelines />
                <div className="relative z-10 w-full">{children}</div>
                <Footer />
              </div>
            </ReactLenis>

            {/* Bottom progressive blur fade */}
            <div
              className="from-background/80 pointer-events-none fixed inset-x-0 bottom-0 z-40 h-16 bg-gradient-to-t to-transparent"
              style={{
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
                WebkitMaskImage:
                  'linear-gradient(to top, black 10%, transparent)',
                maskImage: 'linear-gradient(to top, black 10%, transparent)',
              }}
            />
          </ThemeProvider>
          <Analytics />
        </body>
      </html>
    </ViewTransitions>
  );
}
