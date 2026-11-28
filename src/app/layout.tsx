import type { Metadata, Viewport } from 'next';
import { Creepster, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const creepster = Creepster({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-creepster',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'PennyWise AI v2 — Haunted Carnival Finance & Kitchen',
  description: 'Original haunted-carnival finance tracker, interactive event calendar, and inventory-aware kitchen assistant.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'PennyWise v2',
  },
};

export const viewport: Viewport = {
  themeColor: '#070709',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${creepster.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased selection:bg-rose-900/60 selection:text-rose-100">
        {children}
      </body>
    </html>
  );
}
