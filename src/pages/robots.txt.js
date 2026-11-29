// robots.txt pointing crawlers to the sitemap.
export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${base}/sitemap.xml`, site)}\n`, { headers: { 'Content-Type': 'text/plain' } });
}
