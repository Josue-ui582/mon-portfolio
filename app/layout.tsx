import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Josué HOUNHOUI — Full-Stack Developer & AI Integrator',
  description:
    "Josué HOUNHOUI, développeur Full-Stack (React, Next.js, Node.js, NestJS) en formation Machine Learning Engineering, qui intègre des modèles d'IA dans des produits web. Full-Stack developer integrating AI models into web products.",
  openGraph: {
    title: 'Josué HOUNHOUI — Full-Stack Developer & AI Integrator',
    description: 'Full-Stack developer (React, Next.js, Node.js) training in Machine Learning Engineering.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <Navigation />
            <main>{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
