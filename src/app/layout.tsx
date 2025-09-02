import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '../components/theme/theme-provider';
import Providers from './providers';
import Footer from './components/Footer';
import Navbar from '@/components/layout/Navbar';
import BrandProvider from '@/components/brand/brand-provider';
import PageTransition from '@/components/layout/PageTransition';

export const metadata: Metadata = {
  title: 'HandyFlows',
  description: 'Friendly automation for small businesses. Simplify, save time, and reduce stress with HandyFlows.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <ThemeProvider>
            <BrandProvider>
              <Navbar />
              <main className="min-h-screen">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
            </BrandProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
