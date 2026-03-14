import type { Metadata, Viewport } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import Providers from './components/Providers';

/*
  TYPOGRAPHY
  ─────────────────────────────────────────────────────────
  Playfair Display (display): the serif personality — warm,
  editorial, restaurant-grade. Used for headings, brand name,
  and card titles to give the UI a hand-crafted quality.

  DM Sans (body): clean, geometric sans. Excellent legibility
  at small sizes, modern feel, good companion to Playfair.
  Used for all UI text, prices, and descriptive copy.

  The contrast between the two typefaces is intentional —
  it's the "brains + soul" pairing common in premium brands.
  ─────────────────────────────────────────────────────────
*/
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bites & Co — Handcrafted Food, Fast Delivery',
  description:
    'Order freshly handcrafted burgers, pizza, sides & more. Free delivery in 25–35 minutes.',
  keywords: ['takeaway', 'delivery', 'burgers', 'pizza', 'food', 'order online'],
};

export const viewport: Viewport = {
  themeColor: '#1C3829',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
