import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import SmoothScroll from '@/components/SmoothScroll';

import AmbientBackground from '@/components/AmbientBackground';
import CustomCursor from '@/components/CustomCursor';
import PageProgress from '@/components/PageProgress';
import Preloader from '@/components/Preloader';
import { Suspense } from 'react';


const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600', '700'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Asish | Creative Developer & Designer',
  description: 'Design, code, and life by Asish - A digital space for thoughts, creative works, and scalable products.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="bg-primary text-cream font-sans min-h-screen selection:bg-accent/30 selection:text-accent">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Preloader />
          <CustomCursor />
          <Suspense fallback={null}>
            <PageProgress />
          </Suspense>
          <AmbientBackground />
          <SmoothScroll>

            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
