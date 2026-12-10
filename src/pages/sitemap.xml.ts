import { site } from '@config/site';
import { getPortfolioPublications } from '@utils/portfolio-publications';
import { getCollection } from 'astro:content';

export async function GET() {
  const projects = await getCollection('projects', ({ data }) => !data.draft && !data.redirect);
  const publications = await getPortfolioPublications();
  const paths = [
    '/',
    '/projects/',
    '/publications/',
    ...projects.map(({ id }) => `/projects/${encodeURIComponent(id)}/`),
    ...publications.map(({ entry }) => `/publications/${encodeURIComponent(entry.key)}/`),
  ];
  const urls = paths.map((path) => `<url><loc>${site.url}${site.base}${path}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
