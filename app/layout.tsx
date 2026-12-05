import type { Metadata } from 'next';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/lora/wght.css';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { siteName } from '../lib/site';
import './globals.css';
import './landing.css';

export const metadata: Metadata = {
  title: { default: siteName + ' | Design Preview', template: '%s | ' + siteName },
  description: 'A private design preview of a reading-first poetry portfolio for Folasade Fasoyiro.',
  openGraph: { title: 'Words by Sade', description: 'Poetry, performance and community storytelling by Folasade Fasoyiro.', type: 'website' },
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}



