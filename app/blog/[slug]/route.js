// A post in the new site's design, from Sanity (lib/weave-blog.js). Every published post is built ahead; one published
// later is built on its first visit, then cached like the rest.
import * as live from '@/weave/lib/live.mjs';
import { blogList, postResponse } from '@/lib/weave-blog';

export const revalidate = 60;

export async function generateStaticParams() {
  return (await blogList()).map(({ slug }) => ({ slug }));
}

export function GET(request, { params }) {
  return postResponse(params.slug, { live });
}
