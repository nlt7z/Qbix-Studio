import type { Metadata } from 'next';
import Home from '@/components/blocks/Home';

const SITE_URL = 'https://qbix.space';
const TITLE = 'Qbix for local businesses: videos of your work and done-for-you websites';
const DESC =
  'Videos of your work from $89 a month, ready in 48 hours. A full website from $79, live in 7 days. Made for you by a small design team in Seattle.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/business' },
  // Its own share card: this link goes to local businesses, not startups.
  openGraph: {
    type: 'website',
    siteName: 'Qbix',
    locale: 'en_US',
    images: [{ url: '/og/business.png', width: 1200, height: 630, alt: 'Qbix for local businesses: look as good as your work.' }],
    url: `${SITE_URL}/business`,
    title: TITLE,
    description: DESC,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@QbixStudio',
    creator: '@QbixStudio',
    images: ['/og/business.png'],
    title: TITLE,
    description: DESC,
  },
};

export default function BusinessPage() {
  return <Home audience="business" />;
}
