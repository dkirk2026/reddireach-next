// A founder's page in the new site's design, with their latest posts from Sanity (lib/weave-blog.js).
import * as live from '@/weave/lib/live.mjs';
import { authorResponse } from '@/lib/weave-blog';
import { authors } from '@/data/authors';

export const revalidate = 60;

export function generateStaticParams() {
  return authors.map(({ slug }) => ({ slug }));
}

export function GET(request, { params }) {
  return authorResponse(params.slug, { live });
}
