import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import { Providers } from '@/lib/registry';
import { site } from '@/lib/site';

const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const head = Space_Grotesk({ subsets: ['latin'], variable: '--font-head', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'pt_BR', url: '/', siteName: site.name, title: site.title, description: site.description },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#020846' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${head.variable}`}>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
