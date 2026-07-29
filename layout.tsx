import './globals.css';
import type { Metadata } from 'next';
import { Inter, Dancing_Script, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const dancing = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
  weight: ['400', '600', '700'],
});
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'For My Most Precious Person – Kritika',
  description:
    'A little website made with love, for Kritika.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${dancing.variable} ${playfair.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
