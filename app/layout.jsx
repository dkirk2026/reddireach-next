// Since the switch to the new design (30 Dec 2026), the pages visitors read are Weave's own HTML (public/weave and
// app/blog). This layout now wraps only the Studio and the not-found page, so it loads no site styles or fonts of its own.
import Analytics from '@/components/Analytics';
import { SITE, OG_IMAGE, OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT } from '@/lib/seo';

const GA_ID = process.env.NEXT_PUBLIC_GA4_ID ?? 'G-C3W16CY6DX';

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'ReddiReach · Get AI to recommend your brand',
    template: '%s',
  },
  description:
    'ReddiReach is a Reddit marketing and AI search optimization (GEO) agency. We get your brand cited and recommended by ChatGPT, Perplexity, Gemini and Google AI Overviews through authentic Reddit marketing.',
  icons: { icon: `${SITE}/icon.png` },
  alternates: { canonical: SITE },
  openGraph: {
    type: 'website',
    siteName: 'ReddiReach',
    url: SITE,
    images: [{ url: OG_IMAGE, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT }],
  },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE] },
  robots: { index: true, follow: true },
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'ReddiReach',
      url: SITE,
      logo: `${SITE}/icon.png`,
      description:
        'Reddit marketing and AI search optimization (GEO) agency that gets brands cited and recommended by ChatGPT, Perplexity, Gemini and Google AI Overviews.',
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'ReddiReach', publisher: { '@id': `${SITE}/#organization` } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body>
        {children}
        <Analytics gaId={GA_ID} />
      </body>
    </html>
  );
}
