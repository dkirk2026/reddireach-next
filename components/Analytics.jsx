'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { shouldTrackPath, shouldTrackHost, isCalendlyHref, trackEvent } from '@/lib/analytics';

export default function Analytics({ gaId }) {
  const pathname = usePathname();
  const [prodHost, setProdHost] = useState(false);

  useEffect(() => {
    setProdHost(shouldTrackHost(window.location.hostname));
  }, []);

  const enabled = Boolean(gaId) && shouldTrackPath(pathname) && prodHost;

  useEffect(() => {
    if (!enabled) return undefined;

    function onClick(event) {
      const anchor = event.target && event.target.closest && event.target.closest('a[href]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!isCalendlyHref(href)) return;
      trackEvent('book_call', {
        link_url: href,
        page_path: pathname,
      });
    }

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [enabled, pathname]);

  if (!enabled) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  );
}
