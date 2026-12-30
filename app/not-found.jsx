import { notFoundParts } from '@/weave/lib/live.mjs';

// An address that leads nowhere: the new site's missing page (Weave's design), sent with a 404 status. The root
// layout loads the analytics; Next.js adds the noindex.
const { head, body } = notFoundParts();

// No canonical: the layout's points at the home page, which this is not.
export const metadata = { title: 'Page not found · ReddiReach', alternates: { canonical: null } };

export default function NotFound() {
  return <div dangerouslySetInnerHTML={{ __html: head + body }} />;
}
