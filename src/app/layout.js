import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import AppProviders from '@/components/AppProviders';
import { getSiteSettings, getVisibleCategories } from '@/lib/content';
import { getNumbers } from '@/lib/format';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ruiru Mabati Factory Ltd. | Mabati, Roofing Tiles & Accessories in Kenya',
    template: '%s | Ruiru Mabati Factory',
  },
  description:
    'Ruiru Mabati Factory Ltd. makes and supplies box profile, corrugated, aluzinc and tile-profile mabati, plus roofing nails, washers and screws. Order on WhatsApp or call for prices and delivery countrywide.',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/favicon-180.png',
  },
  openGraph: {
    title: 'Ruiru Mabati Factory Ltd.',
    description: 'Quality mabati, roofing tiles and roofing accessories in Kenya. Order on WhatsApp.',
    images: ['/images/branding/logo.png'],
  },
  // Only adds the verification meta tag if you set this env var — safe to deploy without it.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }) {
  const settings = getSiteSettings();
  const categories = getVisibleCategories();

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-body">
        <GoogleAnalytics />
        <AppProviders whatsappNumbers={getNumbers(settings, 'whatsapp')} callNumbers={getNumbers(settings, 'call')} siteUrl={siteUrl}>
          <Header settings={settings} categories={categories} />
          <main className="flex-1">{children}</main>
          <Footer settings={settings} categories={categories} />
          <StickyWhatsApp settings={settings} />
        </AppProviders>
      </body>
    </html>
  );
}

