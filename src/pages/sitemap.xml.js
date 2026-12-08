import { getPosts } from '../lib/content.js';
import { withBase } from '../lib/paths.js';
import { xml } from '../lib/xml.js';
export async function GET({ site }) {
  const posts = await getPosts(),
    paths = ['/', ...posts.map((p) => '/menu/' + p.slug + '/')];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .map(
          (path) =>
            '<url><loc>' + xml(new URL(withBase(path), site)) + '</loc></url>',
        )
        .join('') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
