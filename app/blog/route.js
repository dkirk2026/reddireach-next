// The blog in the new site's design: every published post from Sanity, laid out by Weave (lib/weave-blog.js).
// Cached for 60 seconds, and refreshed at once when a post is published (app/api/revalidate).
import * as live from '@/weave/lib/live.mjs';
import { blogResponse } from '@/lib/weave-blog';

export const revalidate = 60;

export function GET() {
  return blogResponse({ live });
}
